import { MigrationInterface, QueryRunner } from 'typeorm'

export class RenameTables1793545242788 implements MigrationInterface {
    name = 'RenameTables1793545242788'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "refresh_tokens" DROP CONSTRAINT "FK_610102b60fea1455310ccd299de"`,
        )

        await queryRunner.renameTable('refresh_tokens', 'refreshTokens')
        await queryRunner.query(
            `ALTER TABLE "refreshTokens" ADD CONSTRAINT "FK_265bec4e500714d5269580a0219" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`,
        )
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(
            `ALTER TABLE "refreshTokens" DROP CONSTRAINT "FK_265bec4e500714d5269580a0219"`,
        )
        await queryRunner.renameTable('refreshTokens', 'refresh_tokens')
    }
}
