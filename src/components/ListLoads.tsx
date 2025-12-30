import React, { useState, useEffect, useCallback } from 'react';
import { Load, LoadFilters, Pagination, STATUS_VALUES } from '../types';
import { loadService } from '../api/loadService';

const ListLoads: React.FC = () => {
  const [loads, setLoads] = useState<Load[]>([]);
  const [pagination, setPagination] = useState<Pagination | null>(null);
  const [filters, setFilters] = useState<LoadFilters>({
    page: 1,
    limit: 20,
    includeDetails: false,
  });
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const fetchLoads = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await loadService.getLoads(filters);
      setLoads(response.data);
      setPagination(response.pagination);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch loads');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    fetchLoads();
  }, [fetchLoads]);

  const handleFilterChange = (field: keyof LoadFilters, value: string | number | boolean | undefined) => {
    setFilters({ ...filters, [field]: value, page: 1 }); // Reset to page 1 when filters change
  };

  const handlePageChange = (newPage: number) => {
    setFilters({ ...filters, page: newPage });
  };

  const handleLimitChange = (newLimit: number) => {
    setFilters({ ...filters, limit: newLimit, page: 1 });
  };

  const formatDate = (dateString?: string): string => {
    if (!dateString) return '-';
    try {
      return new Date(dateString).toLocaleString();
    } catch {
      return dateString;
    }
  };

  return (
    <div className="list-loads">
      <h1>List Loads</h1>

      <div className="filters">
        <h2>Filters</h2>
        <div>
          <label>Status:</label>
          <select
            value={filters.status || ''}
            onChange={(e) => handleFilterChange('status', e.target.value || undefined)}
          >
            <option value="">All</option>
            {STATUS_VALUES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label>Customer ID:</label>
          <input
            type="text"
            value={filters.customerId || ''}
            onChange={(e) => handleFilterChange('customerId', e.target.value || undefined)}
          />
        </div>
        <div>
          <label>Pickup Date From:</label>
          <input
            type="datetime-local"
            value={filters.pickupDateSearchFrom ? filters.pickupDateSearchFrom.slice(0, 16) : ''}
            onChange={(e) => {
              const value = e.target.value ? new Date(e.target.value).toISOString() : undefined;
              handleFilterChange('pickupDateSearchFrom', value);
            }}
          />
        </div>
        <div>
          <label>Pickup Date To:</label>
          <input
            type="datetime-local"
            value={filters.pickupDateSearchTo ? filters.pickupDateSearchTo.slice(0, 16) : ''}
            onChange={(e) => {
              const value = e.target.value ? new Date(e.target.value).toISOString() : undefined;
              handleFilterChange('pickupDateSearchTo', value);
            }}
          />
        </div>
        <div>
          <label>
            <input
              type="checkbox"
              checked={filters.includeDetails || false}
              onChange={(e) => handleFilterChange('includeDetails', e.target.checked)}
            />
            Include Details
          </label>
        </div>
        <div>
          <label>Results per page:</label>
          <select
            value={filters.limit || 20}
            onChange={(e) => handleLimitChange(parseInt(e.target.value))}
          >
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div>Loading...</div>
      ) : (
        <>
          <div className="loads-table">
            <table>
              <thead>
                <tr>
                  <th>External TMS Load ID</th>
                  <th>Freight Load ID</th>
                  <th>Status</th>
                  <th>Customer</th>
                  <th>Pickup Location</th>
                  <th>Consignee Location</th>
                  <th>Pickup Date</th>
                  <th>Delivery Date</th>
                </tr>
              </thead>
              <tbody>
                {loads.length === 0 ? (
                  <tr>
                    <td colSpan={8}>No loads found</td>
                  </tr>
                ) : (
                  loads.map((load) => (
                    <tr key={load.externalTMSLoadID || load.freightLoadID}>
                      <td>{load.externalTMSLoadID || '-'}</td>
                      <td>{load.freightLoadID || '-'}</td>
                      <td>{load.status || '-'}</td>
                      <td>{load.customer?.name || load.customer?.externalTMSId || '-'}</td>
                      <td>
                        {load.pickup?.name || 
                         (load.pickup?.city && load.pickup?.state 
                          ? `${load.pickup.city}, ${load.pickup.state}` 
                          : '-')}
                      </td>
                      <td>
                        {load.consignee?.name || 
                         (load.consignee?.city && load.consignee?.state 
                          ? `${load.consignee.city}, ${load.consignee.state}` 
                          : '-')}
                      </td>
                      <td>{formatDate(load.pickup?.readyTime || load.pickup?.apptTime)}</td>
                      <td>{formatDate(load.consignee?.apptTime)}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {pagination && (
            <div className="pagination">
              <button
                disabled={pagination.page === 1}
                onClick={() => handlePageChange(pagination.page - 1)}
              >
                Previous
              </button>
              <span>
                Page {pagination.page} of {pagination.pages} (Total: {pagination.total})
              </span>
              <button
                disabled={pagination.page >= pagination.pages}
                onClick={() => handlePageChange(pagination.page + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default ListLoads;

