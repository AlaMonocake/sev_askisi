import avi from "/src/assets/avatar.png";

type UserProps = {
    name: string;
    lastMessage: string;
    avatar?: string;
}
const User = ({name, lastMessage, avatar}:UserProps): React.JSX.Element => {

    avatar = avi;
    return (
        <>
            <div className="flex justify-start">
            <div className="ml-5 border-2 border-slate-700 max-w-xs p-0">
                <div className="m-2"><img src={avatar} alt="" height="70px" width="70px"/></div>
               <div className="bg-rose-800"> <strong>{name}</strong>
                   <p className="align-text-bottom">{lastMessage}</p>
                   <span className="text-xs text-slate-600 ml-5 mt-1.5">1 min ago</span>
            </div>

            </div>
        </div>
        </>
    )
}
export default User;