
import axios from "axios";
import React from "react";
import LinearProgress from '@mui/material/LinearProgress';
import { API_BASE_URL } from '../config/api';

const ENDPOINT = API_BASE_URL;
const data = [
    {
        "id": "twitter",
        "title": "Follow Fyde's X",
        "img": "/twitter.svg",
        "points": 100,
        "link": "https://x.com/FydeTreasury"
    },
    ,
    {
        "id": "telegram",
        "title": "Join Fyde's TG Channel",
        "img": "/telegram.png",
        "points": 100,
        "link": "https://t.me/fydetreasuryprotocolofficial"
    },
    {
        "id": "discord",
        "title": "Join Fyde's Discord",
        "img": "/discord.svg",
        "points": 100,
        "link": "https://discord.gg/fyde-treasury-protocol-1173642434379526144"
    },
    {
        "id": "fyde",
        "title": "View Fyde's Website",
        "img": "/fyde-single.png",
        "points": 100,
        "link": "https://www.fyde.fi/"
    },
    {
        "id": "linkedin",
        "title": "Follow Fyde's Linkedin",
        "img": "/linkedin.svg",
        "points": 100,
        "link": "https://www.linkedin.com/company/80446952/admin/feed/posts/"
    },
    {
        "id": "medium",
        "title": "Follow Fyde's Medium",
        "img": "/medium.png",
        "points": 100,
        "link": "https://medium.com/@fydetreasury"
    }
];
interface ITaskProps {
    setTab: (status: string) => void;
    user: any;
    totalPoint: number;
    setTotalPoint: (status: number) => void;
    task: string[];
    setTask: (status: string[]) => void;
}

const Task: React.FC<ITaskProps> = ({ setTab, user, totalPoint, setTotalPoint, task, setTask }) => {
    const handleClick = () => {
        setTab("Deposit");
    }
    const handleFollow = (link: any, id: any) => {
        if (id == "telegram") {
            axios.put(`${ENDPOINT}/api/user/task/${user?.id}`, {
                id
            })
                .then(res => {
                    if (res.data) {
                        let newPoints = totalPoint + 100;
                        setTotalPoint(newPoints);
                        setTask([...task, id]);

                        toastr.success("Congratulation! You just earned 100 POINTS");
                    }
                })
                .catch(err => {
                    console.error("er", err);
                }
                )
            window.open(link, '_blank');
        }
        else {
            window.open(link, '_blank');
            //axios
            setTimeout(() => {
                axios.put(`${ENDPOINT}/api/user/task/${user?.id}`, {
                    id
                })
                    .then(res => {
                        if (res.data) {
                            let newPoints = totalPoint + 100;
                            setTotalPoint(newPoints);
                            setTask([...task, id]);
                            toastr.success("Congratulation! You just earned 100 POINTS");
                        }
                    })
                    .catch(err => {
                        console.error("er", err);
                    }
                    )
            }, 5000);
        }

    }
    const handleClaim = () => {
        axios.put(`${ENDPOINT}/api/user/task/${user?.id}`, {
            id: "all"
        })
            .then(res => {
                if (res.data) {
                    let newPoints = totalPoint + 200;
                    setTotalPoint(newPoints);
                    setTask([...task, "all"]);
                    toastr.success("Congratulation! You just earned 200 POINTS");
                }
            })
            .catch(err => {
                console.error("er", err);
            }
            )
    }
    return (
        <div className="h-full flex flex-col text-center items-center justify-around">
            <div className="customCard flex flex-col w-full text-white justify-between items-center">
                <section className="flex flex-row gap-4 items-center">
                    <p className="text-[16px] text-left">
                        COMPLETE THE TASKS TO EARN MORE POINTS AND INVITATIONS
                        
                    </p>
                    <img src="/HowToFees.svg" alt="crown" className="h-[100px] w-[100px] rounded-full scale-150" />
                </section>
                <section className="customCard flex flex-row border-[1px] border-dashed rounded-[10px] w-full items-center justify-between" style={{ borderColor: "#2e2448", padding: "0 0" }} >
                    <div className='flex flex-col p-2 justify-around'>
                        <div className="flex flex-row gap-2">
                            <h2 className="text-[14px]">Complete</h2>
                            <h2 className="text-[14px] text-gray opacity-70">{Math.min(task?.length, 7)}/7</h2>
                        </div>
                        <LinearProgress variant="determinate" value={(Math.min(task?.length, 7) / 7) * 100} />
                    </div>
                    {
                        task.length > 7 ? (
                            <button className='disableBtn text-white p-2 rounded-[10px] text-[20px] text-center'>Claimed</button>
                        ) : (
                            task.length == 7 ? (
                                <button onClick={handleClaim} className='customBtn text-white p-2 rounded-[10px] text-[20px] text-center'>+200 <span className="text-[16px] justify-center items-center">points</span></button>
                            ) : (
                                <button className='disableBtn text-white p-2 rounded-[10px] text-[20px] text-center'>+200 <span className="text-[16px] justify-center items-center">points</span></button>
                            )
                        )
                    }
                </section>
            </div>
            <div className="flex flex-col w-full gap-2">
                <h1 className="font-bold text-[24px] text-white text-left">Tasks</h1>
                <div className="customCard flex flex-col w-full items-center justify-between gap-2 overflow-auto h-[30vh]" style={{ padding: "10px" }}>
                    {
                        data?.map((item: any, index) => (
                            <div key={index} className="item flex flex-row w-full justify-between gap-2 py-2 items-center">
                                <section className="flex flex-row gap-2 justify-between items-center">
                                    <img src={item?.img} alt="x-icon" className="h-[40px] w-[40px]" />
                                    <div className="flex flex-col text-left">
                                        <h1 className="title text-[16px] text-white">{item?.title}</h1>
                                        <h2 className="title text-[12px] opacity-80">
                                            +{item?.points} Points
                                        </h2>
                                    </div>
                                </section>
                                {task.includes(item?.id) ? (
                                    <button onClick={() => handleFollow(item?.link, item?.id)} className="customBtn text-white px-4 py-2">Claimed</button>
                                ) : (
                                    <button onClick={() => handleFollow(item?.link, item?.id)} className="customBtn text-white px-4 py-2">Start</button>
                                )}

                            </div>
                        ))
                    }
                    <div className="item flex flex-row w-full justify-between gap-2 py-2 items-center">
                        <section className="flex flex-row gap-2 justify-between items-center">
                            <img src="/fyde-single.png" alt="x-icon" className="h-[40px] w-[40px]" />
                            <div className="flex flex-col text-left">
                                <h1 className="title text-[16px] text-white">Deposit</h1>
                                <h2 className="title text-[12px] opacity-80">
                                    +1000 Points
                                </h2>
                            </div>
                        </section>
                        {task.includes("deposit") ? (
                            <button onClick={handleClick} className="customBtn text-white px-4 py-2">
                                Claimed
                            </button>
                        ) : (
                            <button onClick={handleClick} className="customBtn text-white px-4 py-2">
                                Start
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Task;