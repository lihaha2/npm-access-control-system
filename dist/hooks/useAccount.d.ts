import { Connector } from 'wagmi';
declare const useAccount: () => {
    address: `0x${string}` | undefined;
    connector: Connector | undefined;
    connectors: readonly Connector<import('wagmi').CreateConnectorFn>[];
    disconnect: import('wagmi/query').DisconnectMutate<unknown>;
    connect: (connector: Connector) => Promise<void>;
};
export default useAccount;
