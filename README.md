# MemeLoop App

Run an AI agent on your desktop and talk to it from your phone. Desktop
manages model providers, conversations, tool approvals and remote execution.
Mobile connects to a paired device so you can send a prompt and follow the
agent's work without copying provider credentials to the phone.

## Try a conversation from Mobile

Start with a working model on Desktop and two devices that can reach each
other. Keep Desktop running throughout the conversation.

1. In Desktop preferences, open **Node Management**. Under **This device**,
   choose **Copy signed invitation**. Share it privately with your phone.
2. On Mobile, open **Connected Nodes → Pair desktop**, paste the invitation
   and tap **Connect**.
3. Check the device identity under **Pending pairing requests** on Desktop.
   Accept only the request you initiated. If asked to compare codes, confirm
   only a match.
4. In **Connected Nodes**, look for **Trusted** and **Online**. Tap
   **Verify access** to check the connection before opening **Agent Chat**.

Try this self-contained prompt in a test conversation:

> Turn these notes into a two-item checklist, earliest deadline first:
> send the demo slides by Friday; test the projector on Wednesday.

The reply should put the projector check first. If access verification works
but the prompt fails, check the model and provider on the execution device.
Pairing establishes trust; it does not configure a model.

## Run from source

Use Node.js 24 and the pnpm version pinned in [package.json](package.json).
Run each block from the repository root. The root workspace manages Mobile;
Desktop has a separate workspace and lockfile for Electron's native modules.
Install only the client you need, or start both in separate terminals.

### Desktop · Electron, Vite and React

```bash
pnpm --dir apps/desktop install --frozen-lockfile
pnpm --dir apps/desktop run start:dev
```

If Electron reports a `better-sqlite3` ABI mismatch, stop Desktop and run
`pnpm --dir apps/desktop exec electron-rebuild -f -w better-sqlite3`.
See the [Desktop guide](apps/desktop/README.md) for packaging and runtime details.

### Mobile · Expo and React Native

```bash
pnpm install --frozen-lockfile
pnpm --filter @memeloop/mobile run start
```

This starts the Expo development server. For a native build, use
`pnpm --filter @memeloop/mobile run android` or, on macOS with Xcode,
`pnpm --filter @memeloop/mobile run ios` with the corresponding SDK installed.

### Checks

| Client | Type check | Unit tests |
| --- | --- | --- |
| Desktop | `pnpm --dir apps/desktop run check` | `pnpm --dir apps/desktop run test:unit` |
| Mobile | `pnpm --filter @memeloop/mobile run typecheck` | `pnpm --filter @memeloop/mobile run test` |

With both workspaces installed, `pnpm run check` and `pnpm run test:unit`
run the corresponding checks across both clients. See [CI](.github/workflows/ci.yml)
for the Linux native build and package smoke tests.

## Optional: add an SSH host

SSH onboarding is separate from pairing a phone. The remote host needs
Node.js 24+ and npm. Desktop passes the installed CLI's `MEMELOOP_CLI_VERSION`
to `memeloop remote bootstrap`. Strict host-key checking is the default;
verify a new host's fingerprint before accepting it on first connection.
