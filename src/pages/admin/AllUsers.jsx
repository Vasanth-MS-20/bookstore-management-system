import { useEffect, useState } from 'react';
import {  ordersAPI } from '../../services/apiService';

const AllUsers = () => {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [total, setTotal] = useState(0);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch(`http://localhost:3000/users?q=${search}&_page=${page}&_limit=${limit}`);
      const data = await res.json();
      const totalCount = res.headers.get('X-Total-Count');
      setUsers(data);
      setTotal(Number(totalCount));
    } catch (err) {
      setError('Failed to load users', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [search, page]);

  const viewOrders = async (user) => {
    setSelectedUser(user);
    const data = await ordersAPI.getByUserId(user.id);
    setOrders(data);
  };

  const totalPages = Math.ceil(total / limit);

  if(error) {
    return <div className="alert alert-danger">{error.message}</div>
  }

  return (
    <section id='all-users' className="container-md mt-4">
      <h3>Admin – Users Management</h3>

      {/* Search */}
      <div className="row my-3">
        <div className="col-md-4">
          <input
            className="form-control"
            placeholder="Search users"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {/* Users Table */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className='table-responsive'>
          <table className="table table-bordered shadow">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td style={{textWrap: 'wrap'}}>{user.email}</td>
                  <td>{user.role || 'user'}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-dark" onClick={() => viewOrders(user)}>
                      View Orders
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Pagination */}
      <div className="d-flex gap-2 mt-3 justify-content-center mt-5">
        <button className="btn btn-dark" disabled={page === 1} onClick={() => setPage(page - 1)}>Prev</button>
        <span>Page {page}</span>
        <button className="btn btn-dark" disabled={page === totalPages} onClick={() => setPage(page + 1)}>Next</button>
      </div>

      {/* User Orders */}
      {selectedUser && (
        <div className="card mt-4 p-3">
          <h5 className='text-center'><b>Orders of {selectedUser.name}</b></h5>
          <hr className='my-1 mb-2' />

          {orders.length === 0 ? (
            <p>No orders found</p>
          ) : (
            <div className='table-responsive-md'>
              <table className="table shadow table-responsive">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Status</th>
                    <th>Total Items</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((order) => (
                    <tr key={order.id}>
                      <td>{order.id}</td>
                      <td>{order.status}</td>
                      <td>{order.items?.length}</td>
                      <td>{new Date(order.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

    </section>
  );
};

export default AllUsers;