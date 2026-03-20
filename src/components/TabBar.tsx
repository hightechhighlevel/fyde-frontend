import React from "react";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faHouse, faTasks, faUserFriends } from '@fortawesome/free-solid-svg-icons';

interface TabProps {
    tab: string;
    setTab: (status: string) => void;
}

const NavBar: React.FC<TabProps> = ({ tab, setTab }) => {
    return (
        <div className="flex flex-row justify-between absolute md:w-[40%] w-full h-[60px] bottom-0 bg-black-100 items-center border-t-[1px] border-gray">
            <FontAwesomeIcon onClick={() => setTab("Home")} className={`cursor-pointer ${tab == 'Home' ? 'text-blue-900' : 'text-white'}  px-2 text-[25px] flex-1 hover:text-graydark hover:opacity-70 transition-all duration-700`} icon={faHouse} />
            <FontAwesomeIcon onClick={() => setTab("Task")} className={`cursor-pointer ${tab == 'Task' || tab == 'Deposit' ? 'text-blue-900' : 'text-white'}  px-2 text-[25px] flex-1 hover:text-graydark hover:opacity-70 transition-all duration-700`} icon={faTasks} />
            <FontAwesomeIcon onClick={() => setTab("Friend")} className={`cursor-pointer ${tab == 'Friend' ? 'text-blue-900' : 'text-white'}  px-2 text-[25px] flex-1 hover:text-graydark hover:opacity-70 transition-all duration-700`} icon={faUserFriends} />
        </div>
    )
}

export default NavBar;