import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { DeleteAllUser } from "./DeleteAllUser";
import styled from "styled-components";
import { fetchUser } from "../api/fetchUser.api";
import { fetchName } from "../api/fetchName.api";
import { addUser, deleteUser } from "../store/slices/UserSlice";
import { DeleteOutlined } from "@ant-design/icons";
import {LoadingOutlined} from '@ant-design/icons'


const UserDetails = () => {
  const dispatch = useDispatch();
  const { data,datas,loading } = useSelector((state) => state.users);
  const [dummyShow, setDummyShow] = useState();
  const handleClick = (payload) => {
    console.log(payload);
    dispatch(addUser(payload));
  };

  useEffect(()=>{
    dispatch(fetchUser())
  },[dispatch])

  const handleDelete =(id)=>{
dispatch(deleteUser(id));
  }

  const handleDummy = () =>{
  setDummyShow(!dummyShow);
  }
  return (<>
  {loading && <LoadingOutlined /> ||
  <Wrapper>
      <div className="content">
        <div className="admin-table">
          <div className="admin-subtitle">List of User Details</div>
          <button
            className="btn add-btn"
            onClick={() => handleClick(fetchName())}
          >
            Add New Users
          </button>
             <button
            className="btn add-btn"
            onClick={() => handleDummy(fetchUser())}
          >
             {dummyShow ? "Hide Users" : "Show Dummy Users"}
          </button>
        </div>
 <ul>
          {data && data.map((user, index) => (
            <li
              key={index}
              className="flex justify-between items-start
               bg-gray-50 hover:bg-gray-100 transition p-3 rounded-lg shadow-sm"
            >
              <span className="text-gray-800 font-medium">{user}</span>
              <button
                onClick={() => handleDelete(index)}
                className="text-red-500 hover:text-red-700"
              >
                <DeleteOutlined />
              </button>
            </li>
          ))}
        </ul>
         <ul>
          {dummyShow && datas && datas.map((user, index) => (
            <li
              key={index}
              className="flex justify-between items-start
               bg-gray-50 hover:bg-gray-100 transition p-3 rounded-lg shadow-sm"
            >
              <span className="text-gray-800 font-medium"><b>Name:</b> {user.name}</span>
              <span className="text-gray-800 font-medium"><b>Username:</b> {user.username}</span>
              <span className="text-gray-800 font-medium"><b>Email:</b> {user.email}</span>
            </li>
          ))}
        </ul>
        <hr />
        <DeleteAllUser />
      </div>
    </Wrapper>


  }
  
  
  </>
  );
};

const Wrapper = styled.section`
  margin: 1rem 3.2rem;

  .content ul {
    list-style-type: none !important;
    display: flex;
    flex-direction: column;
  }

  h3 {
    margin: 0;
  }

  .admin-table {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    margin: 4rem 0;
  }

  .admin-subtitle {
    font-size: 3.2rem;
  }

  .delete-btn {
    background-color: transparent;
    border: none;
  }

  .delete-icon {
    font-size: 2.6rem;
    color: #f12711;
    filter: drop-shadow(0.2rem 0.2rem 0.5rem rgb(255 0 0 / 0.2));
    cursor: pointer;
  }
  @media screen and (max-width: 998px) {
    .admin-subtitle {
      margin-bottom: 1.6rem;
    }
  }
`;

export default UserDetails;
