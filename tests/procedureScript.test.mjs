import test from "node:test";
import assert from "node:assert/strict";
import { prepareSqlScript } from "../src/lib/splitSql.ts";

test("prepares a procedure, its call and its OUT query as one batch", () => {
  const procedure = [
    "CREATE PROCEDURE layout(IN items JSON, OUT result JSON)",
    "BEGIN",
    "  SET result = JSON_ARRAY(JSON_LENGTH(items));",
    "  SELECT result;",
    "END",
  ].join("\r\n");
  const call = "CALL layout(JSON_ARRAY(1, 2), @answer)";
  const select = "SELECT @answer";
  const lines = ["-- define and call", "  dElImItEr $$", procedure + "$$", "DELIMITER ;", call + ";", select + ";"];
  const prepared = prepareSqlScript(lines.join("\r\n"));
  assert.deepEqual(prepared.statements, [procedure, call, select]);
  assert.equal(prepared.serverSql, [lines[0], "", procedure + ";", "", call + ";", select + ";"].join("\r\n"));
});

test("ignores delimiters and command lines inside SQL literals, identifiers and comments", () => {
  const statement = [
    "SELECT 'a''//b', \"c\\\"//d\", `col``//`, 'multiline",
    "DELIMITER ;",
    "//' /* //",
    "DELIMITER ;",
    "*/ -- //",
    "# //",
  ].join("\n");
  const script = "DELIMITER //\n" + statement + "\n//\nDELIMITER ; -- reset\nSELECT 1;";
  const prepared = prepareSqlScript(script);
  assert.equal(prepared.serverSql, "\n" + statement + "\n;\n\nSELECT 1;");
  assert.deepEqual(prepared.statements, [statement, "SELECT 1"]);
});

test("preserves ordinary SQL verbatim, including executable comments", () => {
  const statements = ["SELECT\n  delimiter alias\nFROM settings", "/*!40101 SET @a=1 */", "SELECT ';'"];
  const sql = statements.join(";\n") + "; -- end";
  assert.deepEqual(prepareSqlScript(sql), { serverSql: sql, statements });
});

test("supports switching between custom terminators and a statement ending at EOF", () => {
  const sql = "DELIMITER ;;\nSELECT 1;;\nDELIMITER '//'\nSELECT 2//\nDELIMITER ;\nSELECT 3";
  assert.deepEqual(prepareSqlScript(sql), {
    serverSql: "\nSELECT 1;\n\nSELECT 2;\n\nSELECT 3",
    statements: ["SELECT 1", "SELECT 2", "SELECT 3"],
  });
});
