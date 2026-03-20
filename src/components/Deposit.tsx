
import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleArrowLeft } from '@fortawesome/free-solid-svg-icons';
import axios from "axios";
import toastr from 'toastr';
import { API_BASE_URL, EXTERNAL_API_URL } from '../config/api';

const ENDPOINT = EXTERNAL_API_URL
const ENDPOINT2 = API_BASE_URL
interface IDepositProps {
    user: any;
    totalPoint: number;
    setTotalPoint: (amount: number) => void;
    setTab: (tab: string) => void;
    task: string[];
    setTask: (status: string[]) => void;
}
const Deposit: React.FC<IDepositProps> = ({ user, totalPoint, setTotalPoint, setTab, task, setTask }) => {
    const [transactionId, setTransactionId] = useState<string>("");
    const handleSubmit = () => {
        axios.get(`${ENDPOINT}/api/tx/${transactionId}`)
            .then(res => {
                const isDeposit = res.data;
                if (isDeposit) {
                    const data = {
                        points: 1000,
                        transactionId: transactionId
                    };
                    axios.put(`${ENDPOINT2}/api/user/transaction/${user?.id}`, data)
                        .then(response => {
                            if (response.data) {
                                let newPoints = totalPoint + 1000;
                                setTotalPoint(newPoints);
                                setTransactionId("");
                                toastr.success("You just earned 1000 POINTS.")
                                axios.put(`${ENDPOINT2}/api/user/task/${user?.id}`, {
                                    id: "deposit"
                                    
                                })
                                    .then(res => {
                                        if (res.data) {
                                            setTask([...task, "deposit"]);
                                        }
                                    })
                                    .catch(err => {
                                        console.error("er", err);
                                    }
                                    )
                            }
                            else {
                                toastr.warning("You already used this transaction id!");
                            }
                        })
                        .catch(error => {
                            console.error('Error occurred during PUT request:', error);
                        });
                }
                else {
                    toastr.warning("Invalid Hash");
                }
            })
            .catch((err) => {
                toastr.warning("Invalid Hash");
                console.error("Error:", err);
            })
    }
    return (
        <div className="h-full flex flex-col text-center items-center justify-around">
            <div className="flex flex-row items-start w-full">
                <FontAwesomeIcon onClick={() => setTab("Task")} className='h-[30px] w-[30px] cursor-pointer text-white hover:text-graydark hover:opacity-70 transition-all duration-700' icon={faCircleArrowLeft} />
            </div>
            <div className="flex flex-col w-full text-white justify-between items-center" style={{ borderRadius: "50%" }}>
                <div className="flex flex-col balance gap-10 p-5">
                    <h1 className="font-bold text-[56px] text-white">{totalPoint.toFixed(3)}</h1>
                    <h3 className="font-bold text-[20px]">POINTS</h3>
                </div>
            </div>
            <div className="customCard" style={{ paddingLeft: "10px", paddingRight: "10px" }}>
                <section className="flex flex-row gap-1 items-center">
                    <p className="text-[14px] text-left text-white">
                        Earn 1000 points by depositing eligible tokens. Verify with the transaction ID below
                    </p>
                    <a href="https://app.fyde.fi" target="blank" className="customBtn text-white p-2 text-[14px] w-[200px]">Earn Now!</a>
                </section>
            </div>
            <div className="customCard flex flex-col w-full justify-between items-center gap-2 p-4">
                <section className="flex flex-row gap-4 items-center">
                    <p className="text-[14px] text-left">
                        Please input transaction hash to receive 1000 points
                    </p>
                </section>
                <section className="flex flex-row rounded-[10px] w-full items-center justify-between" style={{ borderColor: "#2e2448", padding: "0 0" }} >
                    <input type="text" placeholder="0x..." value={transactionId} onChange={(e) => setTransactionId(e.target.value)} className="w-full rounded-[10px] bg-inherit border-[1px] p-2  border-r-0 text-[20px] focus:outline-none" style={{ borderColor: "#4D8CEC", color: "#4D8CEC", borderRadius: "10px 0 0 10px" }} />
                    <button onClick={handleSubmit} className="customBtn text-white p-2" style={{ borderRadius: "0px 10px 10px 0", borderWidth: "1px", borderColor: "transparent" }}>Submit</button>
                </section>
            </div>
        </div>
    )
}

export default Deposit;