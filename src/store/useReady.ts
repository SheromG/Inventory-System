import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

const useReady = () => useSyncExternalStore(subscribe, () => true, () => false);

export default useReady;
