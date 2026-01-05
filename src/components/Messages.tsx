type MessagesProps = {
    content: string[];
};
const Messages = ({content}:MessagesProps) => {
    const style: object = {
        display: 'flex',
        flexDirection: 'column',
        color: 'white',
    }
    return (
        <ul style={style}>
            <li className="border-2 border-slate-400 rounded-md p-1">Hello how are you?</li>
            {content.map((msg, i) => (
                <li className="border-2 border-rose-400 rounded-md p-1" key={i}>{msg}</li>
            ))}
        </ul>
    );
}
export default Messages;
