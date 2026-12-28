import { create } from 'zustand';

type Alerts = {
  message: { text: string } | null;
  confirmation: { title: string; text: string; onConfirm: () => void } | null;
};

const useAlerts = create<Alerts>()(() => ({ message: null, confirmation: null }));

export const notify = (text: string) => useAlerts.setState({ message: { text } });

export default useAlerts;
