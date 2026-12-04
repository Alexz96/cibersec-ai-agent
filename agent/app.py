from contextlib import closing
import hashlib
import hmac
import sqlite3

DB_PATH = "banco_de_dados.db"


def verificar_senha(senha_fornecida: str, hash_armazenado: str) -> bool:
    """Compara a senha em texto com o hash armazenado no formato 'salt_hex$hash_hex'."""
    try:
        salt_hex, digest_hex = hash_armazenado.split("$", 1)
        salt = bytes.fromhex(salt_hex)
        hash_esperado = bytes.fromhex(digest_hex)
    except ValueError:
        return False

    hash_calculado = hashlib.scrypt(
        senha_fornecida.encode("utf-8"),
        salt=salt,
        n=16384,
        r=8,
        p=1,
        dklen=len(hash_esperado),
    )
    return hmac.compare_digest(hash_calculado, hash_esperado)


def fazer_login(usuario: str, senha: str) -> str:
    if not isinstance(usuario, str) or not isinstance(senha, str):
        return "Acesso negado!"

    if not usuario.strip() or not senha:
        return "Acesso negado!"

    with closing(sqlite3.connect(DB_PATH)) as conexao:
        cursor = conexao.cursor()
        cursor.execute(
            "SELECT password_hash FROM usuarios WHERE username = ?",
            (usuario,),
        )
        resultado = cursor.fetchone()

    if resultado and verificar_senha(senha, resultado[0]):
        return "Acesso permitido!"

    return "Acesso negado!"