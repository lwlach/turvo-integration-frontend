import React, { useState } from 'react';
import { Load } from '../types';
import { loadService } from '../api/loadService';
import { STATUS_VALUES } from '../types';

const CreateLoad: React.FC = () => {
  // Store datetime-local strings separately for form inputs
  const [pickupReadyTime, setPickupReadyTime] = useState<string>('');
  const [pickupApptTime, setPickupApptTime] = useState<string>('');
  const [consigneeApptTime, setConsigneeApptTime] = useState<string>('');

  const [load, setLoad] = useState<Load>({
    customer: { externalTMSId: '' },
    pickup: {},
    consignee: {},
  });
  const [error, setError] = useState<string>('');
  const [success, setSuccess] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  // Helper to convert datetime-local to RFC3339
  const toRFC3339 = (dateTimeLocal: string): string => {
    if (!dateTimeLocal) return '';
    const date = new Date(dateTimeLocal);
    return date.toISOString();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    try {
      // Convert datetime-local inputs to RFC3339
      const loadToSubmit: Load = { ...load };
      
      if (pickupReadyTime) {
        loadToSubmit.pickup = {
          ...loadToSubmit.pickup,
          readyTime: toRFC3339(pickupReadyTime),
        };
      }
      if (pickupApptTime) {
        loadToSubmit.pickup = {
          ...loadToSubmit.pickup,
          apptTime: toRFC3339(pickupApptTime),
        };
      }
      if (consigneeApptTime) {
        loadToSubmit.consignee = {
          ...loadToSubmit.consignee,
          apptTime: toRFC3339(consigneeApptTime),
        };
      }

      const response = await loadService.createLoad(loadToSubmit);
      setSuccess(`Load created successfully! ID: ${response.id}`);
      // Reset form
      setLoad({
        customer: { externalTMSId: '' },
        pickup: {},
        consignee: {},
      });
      setPickupReadyTime('');
      setPickupApptTime('');
      setConsigneeApptTime('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create load');
    } finally {
      setLoading(false);
    }
  };

  const updateCustomer = (field: keyof NonNullable<Load['customer']>, value: string) => {
    setLoad({
      ...load,
      customer: { ...load.customer, [field]: value } as Load['customer'],
    });
  };

  const updatePickup = (field: keyof NonNullable<Load['pickup']>, value: string | number | boolean) => {
    setLoad({
      ...load,
      pickup: { ...load.pickup, [field]: value } as Load['pickup'],
    });
  };

  const updateConsignee = (field: keyof NonNullable<Load['consignee']>, value: string | number | boolean) => {
    setLoad({
      ...load,
      consignee: { ...load.consignee, [field]: value } as Load['consignee'],
    });
  };

  const updateLoad = (field: keyof Load, value: string | number) => {
    setLoad({ ...load, [field]: value });
  };

  return (
    <div className="create-load">
      <h1>Create Load</h1>
      
      {error && <div className="error">{error}</div>}
      {success && <div className="success">{success}</div>}

      <form onSubmit={handleSubmit}>
        <h2>Basic Information</h2>
        <div>
          <label>External TMS Load ID:</label>
          <input
            type="text"
            value={load.externalTMSLoadID || ''}
            onChange={(e) => updateLoad('externalTMSLoadID', e.target.value)}
          />
        </div>
        <div>
          <label>Freight Load ID:</label>
          <input
            type="text"
            value={load.freightLoadID || ''}
            onChange={(e) => updateLoad('freightLoadID', e.target.value)}
          />
        </div>
        <div>
          <label>Status:</label>
          <select
            value={load.status || ''}
            onChange={(e) => updateLoad('status', e.target.value)}
          >
            <option value="">Select status</option>
            {STATUS_VALUES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>

        <h2>Customer Information (Required)</h2>
        <div>
          <label>External TMS ID *:</label>
          <input
            type="text"
            required
            value={load.customer?.externalTMSId || ''}
            onChange={(e) => updateCustomer('externalTMSId', e.target.value)}
          />
        </div>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={load.customer?.name || ''}
            onChange={(e) => updateCustomer('name', e.target.value)}
          />
        </div>
        <div>
          <label>City:</label>
          <input
            type="text"
            value={load.customer?.city || ''}
            onChange={(e) => updateCustomer('city', e.target.value)}
          />
        </div>
        <div>
          <label>State:</label>
          <input
            type="text"
            value={load.customer?.state || ''}
            onChange={(e) => updateCustomer('state', e.target.value)}
          />
        </div>
        <div>
          <label>Contact:</label>
          <input
            type="text"
            value={load.customer?.contact || ''}
            onChange={(e) => updateCustomer('contact', e.target.value)}
          />
        </div>
        <div>
          <label>Phone:</label>
          <input
            type="text"
            value={load.customer?.phone || ''}
            onChange={(e) => updateCustomer('phone', e.target.value)}
          />
        </div>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={load.customer?.email || ''}
            onChange={(e) => updateCustomer('email', e.target.value)}
          />
        </div>

        <h2>Pickup Information (Required)</h2>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={load.pickup?.name || ''}
            onChange={(e) => updatePickup('name', e.target.value)}
          />
        </div>
        <div>
          <label>City:</label>
          <input
            type="text"
            value={load.pickup?.city || ''}
            onChange={(e) => updatePickup('city', e.target.value)}
          />
        </div>
        <div>
          <label>State:</label>
          <input
            type="text"
            value={load.pickup?.state || ''}
            onChange={(e) => updatePickup('state', e.target.value)}
          />
        </div>
        <div>
          <label>Ready Time:</label>
          <input
            type="datetime-local"
            value={pickupReadyTime}
            onChange={(e) => setPickupReadyTime(e.target.value)}
          />
        </div>
        <div>
          <label>Appointment Time:</label>
          <input
            type="datetime-local"
            value={pickupApptTime}
            onChange={(e) => setPickupApptTime(e.target.value)}
          />
        </div>
        <div>
          <label>Timezone:</label>
          <input
            type="text"
            placeholder="America/New_York"
            value={load.pickup?.timezone || ''}
            onChange={(e) => updatePickup('timezone', e.target.value)}
          />
        </div>

        <h2>Consignee Information (Required)</h2>
        <div>
          <label>Name:</label>
          <input
            type="text"
            value={load.consignee?.name || ''}
            onChange={(e) => updateConsignee('name', e.target.value)}
          />
        </div>
        <div>
          <label>City:</label>
          <input
            type="text"
            value={load.consignee?.city || ''}
            onChange={(e) => updateConsignee('city', e.target.value)}
          />
        </div>
        <div>
          <label>State:</label>
          <input
            type="text"
            value={load.consignee?.state || ''}
            onChange={(e) => updateConsignee('state', e.target.value)}
          />
        </div>
        <div>
          <label>Appointment Time *:</label>
          <input
            type="datetime-local"
            required
            value={consigneeApptTime}
            onChange={(e) => setConsigneeApptTime(e.target.value)}
          />
        </div>
        <div>
          <label>Timezone:</label>
          <input
            type="text"
            placeholder="America/New_York"
            value={load.consignee?.timezone || ''}
            onChange={(e) => updateConsignee('timezone', e.target.value)}
          />
        </div>

        <h2>Additional Information</h2>
        <div>
          <label>PO Numbers (comma-separated):</label>
          <input
            type="text"
            value={load.poNums || ''}
            onChange={(e) => updateLoad('poNums', e.target.value)}
          />
        </div>
        <div>
          <label>Total Weight:</label>
          <input
            type="number"
            step="0.1"
            value={load.totalWeight || ''}
            onChange={(e) => updateLoad('totalWeight', parseFloat(e.target.value) || 0)}
          />
        </div>
        <div>
          <label>Route Miles:</label>
          <input
            type="number"
            step="0.1"
            value={load.routeMiles || ''}
            onChange={(e) => updateLoad('routeMiles', parseFloat(e.target.value) || 0)}
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Creating...' : 'Create Load'}
        </button>
      </form>
    </div>
  );
};

export default CreateLoad;

