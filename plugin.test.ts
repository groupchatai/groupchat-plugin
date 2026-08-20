import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

const pluginRoot = dirname(fileURLToPath(import.meta.url));

const OWNER_MCP_URL = "https://www.groupchat.ai/api/mcp";
const VERSION = "1.1.0";
const SKILLS = ["delegate-agent", "get-started", "triage-inbox"] as const;

type McpConfig = {
  mcpServers: Record<string, { type: string; url: string }>;
};

type Manifest = {
  name: string;
  version?: string;
  skills?: string;
  mcpServers?: string;
};

type Marketplace = {
  plugins: { name: string; source: string }[];
};

function readJson<T>(relativePath: string): T {
  return JSON.parse(readFileSync(join(pluginRoot, relativePath), "utf8")) as T;
}

function readText(relativePath: string): string {
  return readFileSync(join(pluginRoot, relativePath), "utf8");
}

describe("consumer GroupChat plugin", () => {
  it("ships exactly three skills", () => {
    const skillDirs = readdirSync(join(pluginRoot, "skills"), { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort();
    assert.deepEqual(skillDirs, [...SKILLS]);
    for (const name of SKILLS) {
      assert.ok(existsSync(join(pluginRoot, "skills", name, "SKILL.md")));
    }
  });

  it("points every MCP config at the one owner endpoint", () => {
    for (const path of ["mcp.json", ".mcp.json"]) {
      const mcp = readJson<McpConfig>(path);
      assert.equal(Object.keys(mcp.mcpServers).length, 1, `${path} must declare one server`);
      assert.equal(mcp.mcpServers.groupchat?.url, OWNER_MCP_URL, `${path} url`);
    }
  });

  it("carries a manifest for every supported client", () => {
    const manifests = {
      "plugin.json": readJson<Manifest>("plugin.json"),
      ".cursor-plugin/plugin.json": readJson<Manifest>(".cursor-plugin/plugin.json"),
      ".claude-plugin/plugin.json": readJson<Manifest>(".claude-plugin/plugin.json"),
      ".codex-plugin/plugin.json": readJson<Manifest>(".codex-plugin/plugin.json"),
    };

    for (const [path, manifest] of Object.entries(manifests)) {
      assert.equal(manifest.name, "groupchat", `${path} name`);
      assert.equal(manifest.version, VERSION, `${path} version`);
    }

    const cursorManifest = readJson<Manifest & { displayName?: string }>(
      ".cursor-plugin/plugin.json",
    );
    assert.equal(cursorManifest.displayName, "GroupChat");

    // Claude Code auto-detects .mcp.json at the plugin root; Codex needs it declared.
    assert.equal(manifests[".codex-plugin/plugin.json"].mcpServers, "./.mcp.json");
    assert.equal(manifests[".codex-plugin/plugin.json"].skills, "./skills/");
  });

  it("exposes a Claude Code marketplace rooted at this repo", () => {
    const marketplace = readJson<Marketplace>(".claude-plugin/marketplace.json");
    assert.deepEqual(marketplace.plugins.map((entry) => entry.name), ["groupchat"]);
    assert.equal(marketplace.plugins[0].source, "./");
  });

  it("declares the MCP dependency on every skill for Codex", () => {
    for (const name of SKILLS) {
      const yaml = readText(join("skills", name, "agents", "openai.yaml"));
      assert.match(yaml, /type: "mcp"/, `${name} dependency type`);
      assert.match(yaml, /value: "groupchat"/, `${name} server name`);
      assert.ok(yaml.includes(OWNER_MCP_URL), `${name} url`);
    }
  });

  it("never advertises agent MCP or ships rules", () => {
    const everything = [
      "mcp.json",
      ".mcp.json",
      "plugin.json",
      ".cursor-plugin/plugin.json",
      ".claude-plugin/plugin.json",
      ".claude-plugin/marketplace.json",
      ".codex-plugin/plugin.json",
      ...SKILLS.map((name) => join("skills", name, "agents", "openai.yaml")),
    ]
      .map(readText)
      .join("\n");

    assert.doesNotMatch(everything, /\/api\/agent\/mcp/);
    assert.doesNotMatch(everything, /alwaysApply/);
    assert.equal(existsSync(join(pluginRoot, "rules")), false);
  });
});
