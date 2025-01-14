import { ReactNode } from 'react';
interface AccessControlModalProps {
    title: ReactNode;
    children?: ReactNode;
    media?: ReactNode;
}
declare function AccessControlModal({ title, children, media }: AccessControlModalProps): string | number | boolean | import("react/jsx-runtime").JSX.Element | Iterable<ReactNode> | null | undefined;
export default AccessControlModal;
