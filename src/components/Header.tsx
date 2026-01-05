import ico from "/src/assets/ico.png";
import avi from "/src/assets/mypfp.jpg";

type HeaderProps = {
    username: string;
}
const Header = ({username}:HeaderProps ): React.JSX.Element => {

    return (<>
        <header className="bg-rose-800 text-white h-9 text-center flex justify-between">
            <img src={ico} className="h-8 pl-4 rounded-full pr-1 ml-3" alt="logo"></img>

            <input className="bg-rose-50 text-slate-600 rounded-xl text-center h-7 mt-1"
            type="text"
            placeholder=" Search anything"/>
            <div className="flex">
                <img alt="Your profile picture" src={avi} height="30px" width="35px"></img>
                <p className="ml-2">{username}</p>
            </div>

            <p>Settings</p>

            <p className="mr-3">Log out</p>

        </header>
        </>
    )
}
export default Header;