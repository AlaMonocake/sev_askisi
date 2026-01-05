type InputFieldProps = {
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

const InputField = ({ value, onChange }: InputFieldProps) => {

    return (
        <>
            <input className="bg-slate-400 h-8 rounded-md"
            type="text"
            placeholder="Enter your message."
            autoFocus={true}
                   value={value}
                   onChange={onChange}/>
        </>
    )
}
export default InputField;