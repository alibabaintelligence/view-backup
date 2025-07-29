import { Fragment } from "react";

interface Props {
    children: string;
}

const JSONRenderer = ({ children }: Props) => {
    let isJson = false;
    let formatted = '';

    try {
        const parsed = JSON.parse(children);
        formatted = JSON.stringify(parsed, null, 2);
        isJson = true;
    } catch {
        isJson = false;
    }

    return isJson ? (
        <pre style={{
            fontFamily: 'monospace',
            whiteSpace: 'pre-wrap',
        }}>
            {formatted}
        </pre>
    ) : (
        <>{children}</>
    );
};

export default JSONRenderer;
