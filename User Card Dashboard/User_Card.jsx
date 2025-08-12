kimport React from 'react'
import { RxPerson } from "react-icons/rx";
import { GoHeart } from "react-icons/go";
import { MdDone } from "react-icons/md";
import { memo } from 'react';

const User_Card = ({ username, email, age, FollowToggle, follow, id }) => {
    console.log("UserCard___");

    return (
        <div className='p-3 m-3 gap-3 flex flex-col rounded-xl bg-white justify-between hover:scale-105 transition-transform transform duration-100 shadow-2xl select-none'>

            <div className='flex gap-2 '>
                <div className='w-[45px] h-[45px] bg-blue-300 rounded-[50%] text-blue-800 p-2 text-xl flex justify-center items-center'>
                    <RxPerson className='' />
                </div>
                <div className=''>
                    <div className='font-semibold '>{username}</div>
                    <p className='text-[12px] text-gray-400 font-semibold'>{email}</p>
                </div>
            </div>

            <div className='flex flex-col text'>
                <div>
                    <span className='font-semibold'>ID: </span> {id}
                </div>
                <div>
                    <span className='font-semibold'>Age: </span> {age}
                </div>
            </div>

            <div>
                <div onClick={() => FollowToggle(id)} className={`flex items-center justify-center gap-2 rounded-md font-semibold p-2 cursor-pointer select-none ${follow ? "bg-green-400" : "bg-blue-400"}`}>
                    {follow ? <MdDone /> : <GoHeart />}
                    {follow ? "Following" : "Follow"}
                </div>
            </div>
        </div >
    )
}

export default memo(User_Card, (prev, next) => {  // performence optimisation
    return prev.follow === next.follow &&
        prev.username === next.username &&
        prev.email === next.email &&
        prev.age === next.age &&
        prev.id === next.id;
});