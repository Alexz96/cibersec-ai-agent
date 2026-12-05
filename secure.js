// Versão segura do roteador de autenticação e perfil.
// Em produção, combine este código com HTTPS, cookies seguros (HttpOnly, Secure, SameSite)
// e limitação de tentativas (rate limiting) contra força bruta.

const VALID_ID_PATTERN = /^[a-zA-Z0-9_-]{1,64}$/;

function parseUserId(rawId) {
	if (typeof rawId !== 'string') return null;
	const trimmed = rawId.trim();
	return VALID_ID_PATTERN.test(trimmed) ? trimmed : null;
}

function regenerateSession(req) {
	if (typeof req.session?.regenerate !== 'function') {
		return Promise.resolve();
	}

	return new Promise((resolve, reject) => {
		req.session.regenerate((err) => (err ? reject(err) : resolve()));
	});
}

function requireAuth(req, res, next) {
	if (!req.session || !req.session.userId) {
		return res.status(401).json({ error: 'Não autenticado' });
	}
	return next();
}

function createAuthRouter({ express, db, bcrypt }) {
	const router = express.Router();

	router.post('/login', async (req, res) => {
		const { email, password } = req.body ?? {};
		if (typeof email !== 'string' || typeof password !== 'string') {
			return res.status(400).json({ error: 'Credenciais inválidas' });
		}

		const normalizedEmail = email.trim().toLowerCase();
		if (!normalizedEmail || !password || normalizedEmail.length > 254) {
			return res.status(400).json({ error: 'Credenciais inválidas' });
		}

		try {
			// Consulta parametrizada ($1) evita SQL Injection ao separar comando e dados.
			const { rows } = await db.query(
				'SELECT id, email, password_hash FROM users WHERE email = $1 LIMIT 1',
				[normalizedEmail]
			);
			const user = rows[0];

			// Verifica a senha contra o hash armazenado no banco (sem senhas fixas no código).
			const hasValidHash = user && typeof user.password_hash === 'string';
			const isValidPassword = hasValidHash
				? await bcrypt.compare(password, user.password_hash)
				: false;

			if (!isValidPassword) {
				return res.status(401).json({ error: 'Credenciais inválidas' });
			}

			if (!req.session) {
				return res.status(500).json({ error: 'Erro interno' });
			}

			// Renova o ID de sessão após o login para evitar fixação de sessão (Session Fixation).
			await regenerateSession(req);
			req.session.userId = user.id;

			return res.json({ id: user.id, email: user.email });
		} catch (err) {
			// Registra apenas a mensagem técnica, sem expor senha ou dados sensíveis.
			console.error('Erro no login:', err.message);
			return res.status(500).json({ error: 'Erro interno' });
		}
	});

	router.get('/users/:id/profile', requireAuth, async (req, res) => {
		const requestedId = parseUserId(req.params.id);
		if (!requestedId) {
			return res.status(400).json({ error: 'ID inválido' });
		}

		// Autorização em nível de objeto (previne IDOR/BOLA): garante que o usuário só acesse o próprio perfil.
		if (String(req.session.userId) !== String(requestedId)) {
			return res.status(403).json({ error: 'Acesso negado' });
		}

		try {
			const { rows } = await db.query(
				'SELECT id, email, display_name FROM users WHERE id = $1 LIMIT 1',
				[requestedId]
			);
			if (!rows[0]) {
				return res.status(404).json({ error: 'Usuário não encontrado' });
			}

			return res.json(rows[0]);
		} catch (err) {
			console.error('Erro ao buscar perfil:', err.message);
			return res.status(500).json({ error: 'Erro interno' });
		}
	});

	return router;
}

module.exports = { createAuthRouter };
