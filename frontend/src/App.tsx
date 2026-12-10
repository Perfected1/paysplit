
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';

import Login from './pages/Login';
import SignUp from './pages/SignUp';
import ForgotPassword from './pages/ForgotPassword';
import CheckYourEmail from './pages/CheckYourEmail';
import ResetPassword from './pages/ResetPassword';
import Welcome from './pages/Welcome';
import Dashboard from './pages/Dashboard';
import CompleteSetup from './pages/CompleteSetup';
import Notifications from './pages/Notifications';
import Destination from './pages/Destination';
import {
  WalletDetails,
  WalletActivity,
  CreateWallet,
  WalletCreated,
} from './pages/WalletDetails';
import Beneficiaries from './pages/Beneficiaries';
import AddBeneficiary from './pages/AddBeneficiary';
import BeneficiaryDetails from './pages/BeneficiaryDetails';
import TransactionDetails from './pages/TransactionDetails';
import SplitRules from './pages/SplitRules';
import CreateSplitRule from './pages/CreateSplitRule';
import SplitRuleDetails from './pages/SplitRuleDetails';
import SplitRuleSuccess from './pages/SplitRuleSuccess';
import ChooseSplitDestination from './pages/ChooseSplitDestination';



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/check-email" element={<CheckYourEmail />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/switch-account" element={<Navigate to="/" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/complete-setup" element={<CompleteSetup />} />
        <Route path="/notifications" element={<Notifications />} />
        <Route path="/destination" element={<Destination />} />
        <Route path="/wallet/:walletId" element={<WalletDetails />} />
        <Route path="/wallet/:walletId/activity" element={<WalletActivity />} />
        <Route path="/wallet/create" element={<CreateWallet />} />
        <Route path="/wallet/created" element={<WalletCreated />} />
        <Route path="/beneficiaries" element={<Beneficiaries />} />
        <Route path="/beneficiary/create" element={<AddBeneficiary />} />
        <Route path="/beneficiary/details" element={<BeneficiaryDetails />} />
        <Route path="/transaction/details" element={<TransactionDetails />} />
        <Route path="/split-rules" element={<SplitRules />} />
        <Route path="/split-rules/create" element={<CreateSplitRule />} />
        <Route path="/split-rules/success" element={<SplitRuleSuccess />} />
        <Route path="/split-rules/:ruleId" element={<SplitRuleDetails />} />
        <Route path="/split-rules/choose-wallet" element={<ChooseSplitDestination />} />
        <Route path="/split-rules/choose-beneficiary" element={<ChooseSplitDestination />} />
        <Route path="/split-rules/:ruleId/edit" element={<CreateSplitRule />} />


      </Routes>
    </BrowserRouter>
  );
}

export default App;
