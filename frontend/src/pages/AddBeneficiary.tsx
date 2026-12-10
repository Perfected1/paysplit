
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

  function handleAccountNumberChange(value: string) {
    const digits = value.replace(/\D/g, '').slice(0, 10);

    setAccountNumber(digits);
    setAccountChecked(false);
    setAccountName('');
  }

  function handleValidateAccount() {
    if (bank && accountNumber.length === 10) {
      // Placeholder for the bank account verification API.
      // No real account lookup is performed yet.
      setAccountName('Account details pending verification');
      setAccountChecked(true);
    }
  }

  function handleSave(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!bank || accountNumber.length !== 10 || !accountChecked) {
      return;
    }

    const beneficiary: SavedBeneficiary = {
      name: accountName,
      bank,
      accountNumber,
      category,
    };

    navigate('/beneficiaries', {
      state: { savedBeneficiary: beneficiary },
    });
  }

  function handleCreateRule(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!bank || accountNumber.length !== 10 || !accountChecked) {
      return;
    }

    const beneficiary: SavedBeneficiary = {
      name: accountName,
      bank,
      accountNumber,
      category,
    };

    navigate('/split-rules', {
      state: { beneficiary, narration },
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

        <form>
          <div className="beneficiary-form-group">
            <label htmlFor="beneficiary-bank">Bank Name *</label>
            <select
              id="beneficiary-bank"
              value={bank}
              onChange={(event) => {
                setBank(event.target.value);
                setAccountChecked(false);
                setAccountName('');
              }}
              required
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
              required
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

          <div className="beneficiary-form-actions">
            <button
              type="button"
              className="beneficiary-save-button"
              onClick={(event) =>
                handleSave({
                  preventDefault: () => event.preventDefault(),
                } as React.FormEvent<HTMLFormElement>)
              }
            >
              Save
            </button>

            <button
              type="button"
              className="beneficiary-create-rule-button"
              onClick={(event) =>
                handleCreateRule({
                  preventDefault: () => event.preventDefault(),
                } as React.FormEvent<HTMLFormElement>)
              }
            >
              Create Rule
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
