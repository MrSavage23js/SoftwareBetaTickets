// Anuncios: nuevo tipo EXITO ("Buena noticia", verde). Se puede cerrar como los informativos.
import { sql, type Kysely } from 'kysely';

export async function up(db: Kysely<unknown>): Promise<void> {
  await sql`ALTER TABLE anuncios DROP CONSTRAINT ck_anuncios_tipo`.execute(db);
  await sql`ALTER TABLE anuncios ADD CONSTRAINT ck_anuncios_tipo
    CHECK (tipo IN ('INFO', 'EXITO', 'ADVERTENCIA', 'URGENTE'))`.execute(db);
}

export async function down(db: Kysely<unknown>): Promise<void> {
  await sql`UPDATE anuncios SET tipo = 'INFO' WHERE tipo = 'EXITO'`.execute(db);
  await sql`ALTER TABLE anuncios DROP CONSTRAINT ck_anuncios_tipo`.execute(db);
  await sql`ALTER TABLE anuncios ADD CONSTRAINT ck_anuncios_tipo
    CHECK (tipo IN ('INFO', 'ADVERTENCIA', 'URGENTE'))`.execute(db);
}
