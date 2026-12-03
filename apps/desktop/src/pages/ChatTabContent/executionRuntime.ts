import { createDesktopExecutionCoordinator, type DesktopExecutionCoordinatorAdapterOptions } from './executionCoordinatorAdapter';

const runtimes = new WeakMap<object, Map<string, ReturnType<typeof createDesktopExecutionCoordinator>>>();

/** The host owns execution; conversation views only subscribe to it. */
export function getDesktopExecutionCoordinator(host: object, options: DesktopExecutionCoordinatorAdapterOptions) {
  let peers = runtimes.get(host);
  if (!peers) {
    peers = new Map();
    runtimes.set(host, peers);
  }
  let coordinator = peers.get(options.localPeerId);
  if (!coordinator) {
    coordinator = createDesktopExecutionCoordinator(options);
    peers.set(options.localPeerId, coordinator);
  }
  return coordinator;
}
