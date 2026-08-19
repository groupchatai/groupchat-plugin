import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const pluginRoot = dirname(fileURLToPath(import.meta.url));

function readJson(relativePath: string): unknown {
  return JSON.parse(readFileSync(join(pluginRoot, relativePath), "utf8"));
}

describe("consumer GroupChat plugin", () => {
  it("ships owner MCP and exactly three skills", () => {
    const skillDirs = readdirSync(join(pluginRoot, "skills"), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
    assert.deepEqual(skillDirs, ["delegate-agent", "get-started", "triage-inbox"]);
    for (const name of skillDirs) {
      assert.ok(existsSync(join(pluginRoot, "skills", name, "SKILL.md")));
    }

    const mcp = readJson("mcp.json") as {
      mcpServers: { groupchat: { type: string; url: string } };
    };
    assert.equal(mcp.mcpServers.groupchat.url, "https://www.groupchat.ai/api/mcp");
    assert.equal(Object.keys(mcp.mcpServers).length, 1);

    const manifests = JSON.stringify({
      mcp,
      plugin: readJson("plugin.json"),
      cursor: readJson(".cursor-plugin/plugin.json"),
    });
    assert.doesNotMatch(manifests, /\/api\/agent\/mcp/);
    assert.doesNotMatch(manifests, /alwaysApply/);
    assert.equal(existsSync(join(pluginRoot, "rules")), false);
  });
});
