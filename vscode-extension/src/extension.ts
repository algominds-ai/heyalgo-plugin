import * as vscode from "vscode";

const PROVIDER_ID = "heyalgo.mcpServerProvider";
const DEFAULT_ENDPOINT = "https://app.heyalgo.ai/api/mcp";
const ALLOWED_PROFILES = new Set(["core", "full", "research", "outreach", "agency"]);

function buildEndpointUri(): vscode.Uri {
  const cfg = vscode.workspace.getConfiguration("heyalgo.mcp");
  const rawEndpoint = cfg.get<string>("endpoint", DEFAULT_ENDPOINT).trim() || DEFAULT_ENDPOINT;
  const rawProfile = cfg.get<string>("profile", "core").trim();
  const profile = ALLOWED_PROFILES.has(rawProfile) ? rawProfile : "core";

  const base = vscode.Uri.parse(rawEndpoint);
  if (profile === "full" || /(?:^|&)profile=/.test(base.query)) {
    return base;
  }
  const query = base.query ? `${base.query}&profile=${profile}` : `profile=${profile}`;
  return base.with({ query });
}

export function activate(context: vscode.ExtensionContext): void {
  const didChange = new vscode.EventEmitter<void>();

  const provider: vscode.McpServerDefinitionProvider<vscode.McpHttpServerDefinition> = {
    onDidChangeMcpServerDefinitions: didChange.event,
    provideMcpServerDefinitions: () => {
      const uri = buildEndpointUri();
      const server = new vscode.McpHttpServerDefinition("HeyAlgo", uri, undefined, "1.5.2");
      return [server];
    },
  };

  context.subscriptions.push(
    didChange,
    vscode.lm.registerMcpServerDefinitionProvider(PROVIDER_ID, provider),
    vscode.workspace.onDidChangeConfiguration((event) => {
      if (event.affectsConfiguration("heyalgo.mcp")) {
        didChange.fire();
      }
    }),
  );
}

export function deactivate(): void {}
