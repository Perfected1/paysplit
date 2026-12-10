import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { SavedBeneficiary } from './Beneficiaries';
import './Beneficiaries.css';

export default function AddBeneficiary() {
  const navigate = useNavigate();

  const [bank, setBank] = useState('');
  const [accountNumber, setAccountNumber] = useState('');
  const [category, setCategory] = useState('Emergency');
  const [narration, setNarration] = useState('');
  const [accountName, setAccountName] = useState('');
  const [accountChecked, setAccountChecked] = useState(false);
  const [error, setError] = useState('');

  function handleAccountNumberChange(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 10);

    setAccountNumber(digits);
    setAccountChecked(false);
    setAccountName('');
    setError('');
  }

  function handleValidateAccount() {
    setError('');

    if (!bank) {
      setError('Please select a bank.');
      return;
    }

    if (accountNumber.length !== 10) {
      setError('Please enter a valid 10-digit account number.');
      return;
    }

    // Placeholder only. Real bank account verification is not connected.
    setAccountName('Account details pending verification');
    setAccountChecked(true);
  }

  function getBeneficiary(): SavedBeneficiary | null {
    setError('');

    if (!bank) {
      setError('Please select a bank.');
      return null;
    }

    if (accountNumber.length !== 10) {
      setError('Please enter a valid 10-digit account number.');
      return null;
    }

    if (!accountChecked) {
      setError('Please validate the account before continuing.');
      return null;
    }

    return {
      name: accountName,
      bank,
      accountNumber,
      category,
    };
  }

  function handleSave() {
    const beneficiary = getBeneficiary();

    if (!beneficiary) return;

    navigate('/beneficiaries', {
      state: { savedBeneficiary: beneficiary },
    });
  }

  function handleCreateRule() {
    const beneficiary = getBeneficiary();

    if (!beneficiary) return;

    navigate('/split-rules/create', {
      state: {
        destinationType: 'beneficiary',
        selectedDestination: beneficiary.name,
        beneficiary,
        narration,
      },
    });
  }

  return (
    <div className="add-beneficiary-overlay">
      <section className="add-beneficiary-modal">
        <button
          type="button"
          className="add-beneficiary-close"
          onClick={() => navigate('/destination')}
          aria-label="Close"
        >
          <i className="bi bi-x-lg" />
        </button>

        <h1>Add Beneficiary</h1>

        <form onSubmit={(event) => event.preventDefault()} noValidate>
          <div className="beneficiary-form-group">
            <label htmlFor="beneficiary-bank">Bank Name *</label>
            <select
              id="beneficiary-bank"
              value={bank}
              onChange={(event) => {
                setBank(event.target.value);
                setAccountChecked(false);
                setAccountName('');
                setError('');
              }}
            >
              <option value="">Select bank</option>
              <option value="Access Bank">Access Bank</option>
              <option value="Zenith Bank PLC">Zenith Bank PLC</option>
              <option value="First Bank">First Bank</option>
              <option value="GTBank">GTBank</option>
              <option value="United Bank for Africa">United Bank for Africa</option>
              <option value="Sterling Bank">Sterling Bank</option>
              <option value="Eco Bank">Eco Bank</option>
              <option value="Jaiz Bank">Jaiz Bank</option>
              <option value="Fidelity Bank">Fidelity Bank</option>
              <option value="Other">Other</option>
            </select>
          </div>

          <div className="beneficiary-form-group">
            <label htmlFor="beneficiary-account">
              Account Number (10 Digits)
            </label>

            <input
              id="beneficiary-account"
              type="text"
              inputMode="numeric"
              value={accountNumber}
              onChange={(event) =>
                handleAccountNumberChange(event.target.value)
              }
              placeholder="e.g 1500000000"
              maxLength={10}
            />
          </div>

          <button
            type="button"
            className="beneficiary-validate-button"
            disabled={!bank || accountNumber.length !== 10}
            onClick={handleValidateAccount}
          >
            <i className="bi bi-check-circle-fill" />
            {accountChecked ? 'Account details checked' : 'Validate Account'}
          </button>

          {accountChecked && (
            <p className="beneficiary-validation-note">
              Account lookup integration is not connected yet.
            </p>
          )}

          <div className="beneficiary-form-group">
            <label htmlFor="beneficiary-category">Select Category</label>
            <select
              id="beneficiary-category"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option>Emergency</option>
              <option>Food & Drinks</option>
              <option>Education</option>
              <option>Family</option>
              <option>Rent</option>
              <option>Others</option>
            </select>
          </div>

          <div className="beneficiary-form-group">
            <label htmlFor="beneficiary-narration">
              Payment Narration (optional)
            </label>
            <input
              id="beneficiary-narration"
              value={narration}
              onChange={(event) => setNarration(event.target.value)}
              placeholder="e.g payment for rent"
            />
          </div>

          {error && (
            <p className="beneficiary-form-error" role="alert">
              {error}
            </p>
          )}

          <div className="beneficiary-form-actions">
            <button
              type="button"
              className="beneficiary-save-button"
              onClick={handleSave}
            >
              Save
            </button>

            <button
              type="button"
              className="beneficiary-create-rule-button"
              onClick={handleCreateRule}
            >
              Create Rule
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}