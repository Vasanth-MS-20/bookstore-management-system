import { useState } from "react"
import { useEffect } from "react"
import { booksAPI, ordersAPI, usersAPI } from "../../services/apiService"

import AdminPieChart from "./charts/AdminPieChart";
import AdminLineChart from "./charts/AdminLineChart";

const AdminIndex = () => {

  const [users, setUsers] = useState([])
  const [books, setBooks] = useState([])
  const [orders, setOrders] = useState([])
  const [roles, setRoles] = useState('admin')

  useEffect(()=> {
    const fetchAllData = async () => {
      const usersData = await usersAPI.getAllUsers()
      const booksData = await booksAPI.getAllBooks()
      const ordersData = await ordersAPI.getAllOrders()

      setUsers(usersData)
      setBooks(booksData)
      setOrders(ordersData)
    }

    fetchAllData()
  }, [])

  return (
    <>
      <section id='admin-index' className="container-md">
        <div className="row mb-3">
          <div className="col-md-4 ps-2 text-center mt-2" data-bs-theme='dark'>
            <div className="card">
              <div className="card-body">
                <div className="h5">Total Users</div>
                <div className="h6">{users?.length}</div>
              </div>
            </div>
          </div>
          <div className="col-md-4 px-2 text-center mt-2" data-bs-theme='dark'>
            <div className="card">
              <div className="card-body">
                <div className="h5">Total Books</div>
                <div className="h6">{books?.length}</div>
              </div>
            </div>
          </div>
          <div className="col-md-4 pe-2 text-center mt-2" data-bs-theme='dark'>
            <div className="card">
              <div className="card-body">
                <div className="h5">Total Orders</div>
                <div className="h6">{orders?.length}</div>
              </div>
            </div>
          </div>
        </div>

        <div className="row">
          <div className="col-md-6">
            <div className="sub-section-1 mt-4 card" data-bs-theme='dark'>
              <div className="row">
                <div className="col-4">
                  <ul className="list-group">
                    <li onClick={()=>setRoles('admin')} className="list-group-item">Admin</li>
                    <li onClick={()=>setRoles('subAdmin')} className="list-group-item">Sub Admin</li>
                    <li onClick={()=>setRoles('user')} className="list-group-item">User</li>
                  </ul>
                </div>
                <div className="col-8 my-auto">
                  {roles === 'admin' && <div>create, read, update and delete</div>}
                  {roles === 'subAdmin' && <div>create, read, update</div>}
                  {roles === 'user' && <div>read</div>}
                </div>
              </div>
            </div>
            <div className="sub-section-2 mt-3">
              <div className="card p-3" data-bs-theme='dark'>
                <AdminLineChart orders={orders} />
              </div>
            </div>
          </div>
          <div className="col-md-6 mt-3 mt-md-0">
            <div className="card p-3" data-bs-theme='dark'>
              <AdminPieChart orders={orders} />
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default AdminIndex