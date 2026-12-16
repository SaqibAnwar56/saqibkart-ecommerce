import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

export default function AnyAuthRoute(){
  const { userInfo, adminInfo } = useContext(AuthContext);
  return (userInfo || adminInfo?.isAdmin) ? <Outlet/> : <Navigate to="/login" replace/>;
}
