import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';

// TypeScript type for our sort configuration
type SortConfig = {
  key: 'name' | 'email' | 'role' | 'status';
  direction: 'asc' | 'desc';
} | null;
const users = [
  { id: 1, name: 'John Doe', email: 'john@example.com', role: 'Admin', status: 'Active' },
  { id: 2, name: 'Jane Smith', email: 'jane@example.com', role: 'User', status: 'Active' },
  { id: 3, name: 'Bob Johnson', email: 'bob@example.com', role: 'User', status: 'Inactive' },
  { id: 4, name: 'Alice Williams', email: 'alice@example.com', role: 'Manager', status: 'Active' },
  { id: 5, name: 'Charlie Brown', email: 'charlie@example.com', role: 'User', status: 'Active' },
  { id: 6, name: 'Diana Prince', email: 'diana@example.com', role: 'Admin', status: 'Inactive' },
  { id: 7, name: 'Eve Torres', email: 'eve@example.com', role: 'Manager', status: 'Active' },
  { id: 8, name: 'Frank Castle', email: 'frank@example.com', role: 'User', status: 'Active' },
];

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [sortConfig, setSortConfig] = useState<SortConfig>(null);

  // Filter users
  const filteredUsers = users.filter(user => {
    const matchesSearch = 
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesRole = roleFilter === 'All' || user.role === roleFilter;
    
    return matchesSearch && matchesRole;
  });

  // Sort users
  const sortedUsers = [...filteredUsers].sort((a, b) => {
    if (!sortConfig) return 0;

    const aValue = a[sortConfig.key];
    const bValue = b[sortConfig.key];

    if (aValue < bValue) {
      return sortConfig.direction === 'asc' ? -1 : 1;
    }
    if (aValue > bValue) {
      return sortConfig.direction === 'asc' ? 1 : -1;
    }
    return 0;
  });

  const handleSort = (key: 'name' | 'email' | 'role' | 'status') => {
    let direction: 'asc' | 'desc' = 'asc';
    
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    
    setSortConfig({ key, direction });
  };

  // Status Badge Component
  const StatusBadge = ({ status }: { status: string }) => {
    const isActive = status === 'Active';
    
    return (
      <span style={{
        padding: '6px 14px',
        borderRadius: '16px',
        fontSize: '12px',
        fontWeight: '600',
        backgroundColor: isActive ? '#d4edda' : '#f8d7da',
        color: isActive ? '#155724' : '#721c24',
        display: 'inline-block',
        textTransform: 'uppercase',
        letterSpacing: '0.5px'
      }}>
        {status}
      </span>
    );
  };

  // Calculate stats
  const totalUsers = users.length;
  const activeUsers = users.filter(u => u.status === 'Active').length;
  const adminCount = users.filter(u => u.role === 'Admin').length;
  const managerCount = users.filter(u => u.role === 'Manager').length;

  return (
    <div style={{ 
      padding: '40px', 
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      backgroundColor: '#f8f9fa',
      minHeight: '100vh'
    }}>
      {/* HEADER */}
      <div style={{ marginBottom: '40px' }}>
        <h1 style={{ 
          margin: '0 0 8px 0', 
          fontSize: '32px', 
          fontWeight: '700',
          color: '#1a202c'
        }}>
          User Management Dashboard
        </h1>
        <p style={{ 
          margin: 0, 
          fontSize: '16px', 
          color: '#718096' 
        }}>
          Monitor and manage your user base
        </p>
      </div>

      {/* STATS CARDS */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px', 
        marginBottom: '30px' 
      }}>
        <div style={{
          backgroundColor: 'white',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0',
          transition: 'transform 0.2s, box-shadow 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        }}>
          <div style={{ fontSize: '14px', color: '#718096', marginBottom: '8px', fontWeight: '500' }}>
            Total Users
          </div>
          <div style={{ fontSize: '36px', fontWeight: '700', color: '#2d3748' }}>
            {totalUsers}
          </div>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0',
          transition: 'transform 0.2s, box-shadow 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        }}>
          <div style={{ fontSize: '14px', color: '#718096', marginBottom: '8px', fontWeight: '500' }}>
            Active Users
          </div>
          <div style={{ fontSize: '36px', fontWeight: '700', color: '#38a169' }}>
            {activeUsers}
          </div>
          <div style={{ fontSize: '12px', color: '#718096', marginTop: '4px' }}>
            {Math.round((activeUsers / totalUsers) * 100)}% of total
          </div>
        </div>
        
        <div style={{
          backgroundColor: 'white',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0',
          transition: 'transform 0.2s, box-shadow 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        }}>
          <div style={{ fontSize: '14px', color: '#718096', marginBottom: '8px', fontWeight: '500' }}>
            Administrators
          </div>
          <div style={{ fontSize: '36px', fontWeight: '700', color: '#3182ce' }}>
            {adminCount}
          </div>
        </div>

        <div style={{
          backgroundColor: 'white',
          padding: '24px',
          borderRadius: '12px',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          border: '1px solid #e2e8f0',
          transition: 'transform 0.2s, box-shadow 0.2s'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.1)';
        }}>
          <div style={{ fontSize: '14px', color: '#718096', marginBottom: '8px', fontWeight: '500' }}>
            Managers
          </div>
          <div style={{ fontSize: '36px', fontWeight: '700', color: '#805ad5' }}>
            {managerCount}
          </div>
        </div>
      </div>

      {/* FILTERS SECTION */}
      <div style={{
        backgroundColor: 'white',
        padding: '24px',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        border: '1px solid #e2e8f0',
        marginBottom: '24px',
        display: 'flex',
        gap: '16px',
        alignItems: 'center',
        flexWrap: 'wrap'
      }}>
        <div style={{ flex: '1', minWidth: '250px' }}>
          <input
            type="text"
            placeholder="🔍 Search by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '12px 16px',
              border: '2px solid #e2e8f0',
              borderRadius: '8px',
              fontSize: '14px',
              outline: 'none',
              transition: 'border-color 0.2s',
              boxSizing: 'border-box'
            }}
            onFocus={(e) => e.target.style.borderColor = '#3182ce'}
            onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
          />
        </div>
        
        <select
          value={roleFilter}
          onChange={(e) => setRoleFilter(e.target.value)}
          style={{
            padding: '12px 16px',
            border: '2px solid #e2e8f0',
            borderRadius: '8px',
            fontSize: '14px',
            cursor: 'pointer',
            backgroundColor: 'white',
            outline: 'none',
            fontWeight: '500'
          }}
        >
          <option value="All">All Roles</option>
          <option value="Admin">Admin</option>
          <option value="Manager">Manager</option>
          <option value="User">User</option>
        </select>
        
        <div style={{ 
          marginLeft: 'auto',
          fontSize: '14px', 
          color: '#718096',
          fontWeight: '500'
        }}>
          Showing <span style={{ color: '#3182ce', fontWeight: '700' }}>{sortedUsers.length}</span> of {totalUsers} users
        </div>
      </div>

      {/* TABLE */}
      <div style={{
        backgroundColor: 'white',
        borderRadius: '12px',
        boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        border: '1px solid #e2e8f0',
        overflow: 'hidden'
      }}>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ backgroundColor: '#f7fafc', borderBottom: '2px solid #e2e8f0' }}>
              <th 
                onClick={() => handleSort('name')}
                style={{
                  padding: '16px 20px',
                  textAlign: 'left',
                  fontWeight: '600',
                  color: '#2d3748',
                  cursor: 'pointer',
                  userSelect: 'none',
                  fontSize: '14px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  backgroundColor: sortConfig?.key === 'name' ? '#edf2f7' : '#f7fafc',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#edf2f7'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = sortConfig?.key === 'name' ? '#edf2f7' : '#f7fafc'}
              >
                Name {sortConfig?.key === 'name' && (
                  <span style={{ marginLeft: '4px', color: '#3182ce' }}>
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th 
                onClick={() => handleSort('email')}
                style={{
                  padding: '16px 20px',
                  textAlign: 'left',
                  fontWeight: '600',
                  color: '#2d3748',
                  cursor: 'pointer',
                  userSelect: 'none',
                  fontSize: '14px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  backgroundColor: sortConfig?.key === 'email' ? '#edf2f7' : '#f7fafc',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#edf2f7'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = sortConfig?.key === 'email' ? '#edf2f7' : '#f7fafc'}
              >
                Email {sortConfig?.key === 'email' && (
                  <span style={{ marginLeft: '4px', color: '#3182ce' }}>
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th 
                onClick={() => handleSort('role')}
                style={{
                  padding: '16px 20px',
                  textAlign: 'left',
                  fontWeight: '600',
                  color: '#2d3748',
                  cursor: 'pointer',
                  userSelect: 'none',
                  fontSize: '14px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  backgroundColor: sortConfig?.key === 'role' ? '#edf2f7' : '#f7fafc',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#edf2f7'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = sortConfig?.key === 'role' ? '#edf2f7' : '#f7fafc'}
              >
                Role {sortConfig?.key === 'role' && (
                  <span style={{ marginLeft: '4px', color: '#3182ce' }}>
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
              <th 
                onClick={() => handleSort('status')}
                style={{
                  padding: '16px 20px',
                  textAlign: 'left',
                  fontWeight: '600',
                  color: '#2d3748',
                  cursor: 'pointer',
                  userSelect: 'none',
                  fontSize: '14px',
                  textTransform: 'uppercase',
                  letterSpacing: '0.5px',
                  backgroundColor: sortConfig?.key === 'status' ? '#edf2f7' : '#f7fafc',
                  transition: 'background-color 0.2s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#edf2f7'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = sortConfig?.key === 'status' ? '#edf2f7' : '#f7fafc'}
              >
                Status {sortConfig?.key === 'status' && (
                  <span style={{ marginLeft: '4px', color: '#3182ce' }}>
                    {sortConfig.direction === 'asc' ? '↑' : '↓'}
                  </span>
                )}
              </th>
            </tr>
          </thead>
          <tbody>
            {sortedUsers.map((user, index) => (
              <tr 
                key={user.id} 
                style={{ 
                  borderBottom: index < sortedUsers.length - 1 ? '1px solid #e2e8f0' : 'none',
                  transition: 'background-color 0.15s'
                }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f7fafc'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
              >
                <td style={{ padding: '16px 20px', color: '#2d3748', fontWeight: '500' }}>
                  {user.name}
                </td>
                <td style={{ padding: '16px 20px', color: '#718096' }}>
                  {user.email}
                </td>
                <td style={{ padding: '16px 20px' }}>
                  <span style={{
                    padding: '4px 10px',
                    borderRadius: '6px',
                    fontSize: '13px',
                    fontWeight: '500',
                    backgroundColor: 
                      user.role === 'Admin' ? '#ebf8ff' :
                      user.role === 'Manager' ? '#faf5ff' :
                      '#f7fafc',
                    color:
                      user.role === 'Admin' ? '#2c5282' :
                      user.role === 'Manager' ? '#553c9a' :
                      '#4a5568'
                  }}>
                    {user.role}
                  </span>
                </td>
                <td style={{ padding: '16px 20px' }}>
                  <StatusBadge status={user.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        
        {sortedUsers.length === 0 && (
          <div style={{
            padding: '60px 20px',
            textAlign: 'center',
            color: '#718096'
          }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>🔍</div>
            <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', color: '#2d3748' }}>
              No users found
            </div>
            <div style={{ fontSize: '14px' }}>
              Try adjusting your search or filter criteria
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;