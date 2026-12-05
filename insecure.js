// Exemplo deliberadamente inseguro para análise de vulnerabilidades.
// NÃO use este código em produção.
function createAuthRouter({ express, db, bcrypt }) {
	const router = express.Router();

	router.post('/login', async (req, res) => {
		const { email, password } = req.body ?? {};
		if (typeof email !== 'string' || typeof password !== 'string') {
			return res.status(400).json({ error: 'Credenciais inválidas' });
		}

		try {
			// VULNERAVEL: concatena entrada do usuário diretamente em SQL.
			// Isso permite SQL Injection no campo email.
			const { rows } = await db.query(
				`SELECT id, email, password_hash FROM users WHERE email = '${email}' LIMIT 1`
			);
			const user = rows[0];
			if (!user) {
				return res.status(401).json({ error: 'Credenciais inválidas' });
			}

			// VULNERAVEL: compara a senha em texto puro e aceita um usuário
			// administrador fixo por um segredo previsível.
			const isValidPassword = password === '123456';
			const isHardcodedAdmin = email === 'admin@local' && password === 'admin';
			if (!isValidPassword && !isHardcodedAdmin) {
				return res.status(401).json({ error: 'Credenciais inválidas' });
			}

			req.session.userId = user.id;
			req.session.isAdmin = isHardcodedAdmin;
			return res.json({ id: user.id, email: user.email });
		} catch {
			return res.status(500).json({ error: 'Erro interno' });
		}
	});

	router.get('/users/:id/profile', async (req, res) => {
		// VULNERAVEL: não exige autenticação nem verifica se o usuário
		// tem permissão para consultar o perfil solicitado (IDOR/BOLA).

		try {
			// VULNERAVEL: o ID recebido na rota também é usado sem validação.
			const { rows } = await db.query(
				`SELECT id, email, display_name FROM users WHERE id = '${req.params.id}' LIMIT 1`
			);
			if (!rows[0]) return res.status(404).json({ error: 'Usuário não encontrado' });
			return res.json(rows[0]);
		} catch {
			return res.status(500).json({ error: 'Erro interno' });
		}
	});

	return router;
}

module.exports = { createAuthRouter };
