import React, { memo, useCallback, useState } from 'react'
import User_Card from './User_Card'
import { FaWindowClose } from 'react-icons/fa';

const UserData = [
  {
    "id": 1,
    "name": "Alex Smith",
    "email": "alex.smith@example.com",
    "age": 32,
    "follow": false
  },
  {
    "id": 2,
    "name": "Maria Garcia",
    "email": "maria.garcia@example.com",
    "age": 28,
    "follow": false
  },
  {
    "id": 3,
    "name": "James Chen",
    "email": "james.chen@example.com",
    "age": 45,
    "follow": false
  },
  {
    "id": 4,
    "name": "Emily Johnson",
    "email": "emily.johnson@example.com",
    "age": 23,
    "follow": false
  },
  {
    "id": 5,
    "name": "David Williams",
    "email": "david.williams@example.com",
    "age": 38,
    "follow": false
  },
  {
    "id": 6,
    "name": "Sophia Brown",
    "email": "sophia.brown@example.com",
    "age": 29,
    "follow": false
  },
  {
    "id": 7,
    "name": "Daniel Wilson",
    "email": "daniel.wilson@example.com",
    "age": 41,
    "follow": false
  },
  {
    "id": 8,
    "name": "Olivia Miller",
    "email": "olivia.miller@example.com",
    "age": 35,
    "follow": false
  },
  {
    "id": 9,
    "name": "Michael Davis",
    "email": "michael.davis@example.com",
    "age": 50,
    "follow": false
  },
  {
    "id": 10,
    "name": "Jessica Moore",
    "email": "jessica.moore@example.com",
    "age": 27,
    "follow": false
  }
]

const User = () => {
  const [Follow, setFollow] = useState(UserData);
  // const [User, SetUser] = useState(UserData);

  const FollowToggle = useCallback((id) => {
    setFollow(prevUsers =>
      prevUsers.map((item) => item.id === id ? { ...item, follow: !item.follow } : item)
    )
    console.log(UserData);
  }, []);

  return (
    <div className='bg-gray-200 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5'>
      {Follow.map((user) => (
        <User_Card key={user.id} username={user.name} email={user.email} age={user.age} FollowToggle={FollowToggle} follow={user.follow} id={user.id} />
      ))}
    </div>
  )
}

export default memo(User);