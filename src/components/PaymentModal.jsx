import React, { useState } from 'react';
import { X, QrCode, CreditCard, Landmark, ShieldCheck, CheckCircle2, Lock, Sparkles, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import confetti from 'canvas-confetti';

export const PaymentModal = ({ course, onClose, onSuccess }) => {
  const { completePurchase } = useAuth();
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'netbanking'
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentDone, setPaymentDone] = useState(false);
  const [completedTx, setCompletedTx] = useState(null);

  // Form states
  const [upiId, setUpiId] = useState('user@okaxis');
  const [cardNumber, setCardNumber] = useState('4532 8912 3456 7890');
  const [cardExp, setCardExp] = useState('12/28');
  const [cardCvv, setCardCvv] = useState('888');
  const [selectedBank, setSelectedBank] = useState('HDFC Bank');

  if (!course) return null;

  const handlePayNow = (e) => {
    e.preventDefault();
    setIsProcessing(true);

    setTimeout(() => {
      let methodText = 'UPI Scan / GPay';
      if (paymentMethod === 'card') methodText = `Credit Card (${cardNumber.slice(-4)})`;
      if (paymentMethod === 'netbanking') methodText = `NetBanking (${selectedBank})`;

      const tx = completePurchase(course, methodText);
      setIsProcessing(false);
      setPaymentDone(true);
      setCompletedTx(tx);

      // Trigger celebratory confetti effect
      try {
        confetti({
          particleCount: 100,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {
        console.log("Confetti trigger:", err);
      }
    }, 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '620px' }}>
        
        {/* Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={22} color="#10b981" />
            <h3 style={{ color: 'white', fontSize: '1.25rem' }}>Secure Checkout & Payment Gateway</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="modal-body">
          
          {!paymentDone ? (
            <>
              {/* Selected Plan Summary Box */}
              <div style={{ 
                background: 'linear-gradient(135deg, #131d33 0%, #0d1526 100%)', 
                border: '1px solid rgba(56, 189, 248, 0.3)',
                borderRadius: '12px',
                padding: '1.25rem',
                marginBottom: '1.5rem'
              }}>
                <span className="badge badge-py">{course.category}</span>
                <h4 style={{ color: 'white', fontSize: '1.2rem', marginTop: '0.4rem' }}>{course.title}</h4>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                  <div>
                    <span style={{ fontSize: '0.85rem', color: '#9ca3af' }}>Monthly Subscription</span>
                    <p style={{ color: '#10b981', fontSize: '0.82rem', fontWeight: 600 }}>Save ₹{course.totalSavings}/mo applied</p>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontSize: '1.6rem', fontWeight: 800, color: 'white' }}>₹{course.monthlyPrice}</span>
                    <span style={{ fontSize: '0.8rem', color: '#9ca3af' }}> / month</span>
                  </div>
                </div>
              </div>

              {/* Payment Methods Tabs */}
              <label className="form-label">Select Payment Method</label>
              <div className="payment-methods-grid">
                <div 
                  className={`payment-method-card ${paymentMethod === 'upi' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('upi')}
                >
                  <QrCode size={24} color="#38bdf8" style={{ margin: '0 auto 6px' }} />
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'white' }}>UPI / QR Code</div>
                  <div style={{ fontSize: '0.72rem', color: '#9ca3af' }}>GPay, PhonePe, Paytm</div>
                </div>

                <div 
                  className={`payment-method-card ${paymentMethod === 'card' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('card')}
                >
                  <CreditCard size={24} color="#ffe873" style={{ margin: '0 auto 6px' }} />
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'white' }}>Cards</div>
                  <div style={{ fontSize: '0.72rem', color: '#9ca3af' }}>Debit & Credit Cards</div>
                </div>

                <div 
                  className={`payment-method-card ${paymentMethod === 'netbanking' ? 'selected' : ''}`}
                  onClick={() => setPaymentMethod('netbanking')}
                >
                  <Landmark size={24} color="#34d399" style={{ margin: '0 auto 6px' }} />
                  <div style={{ fontSize: '0.88rem', fontWeight: 600, color: 'white' }}>Net Banking</div>
                  <div style={{ fontSize: '0.72rem', color: '#9ca3af' }}>All Major Banks</div>
                </div>
              </div>

              {/* Form details depending on payment method */}
              <form onSubmit={handlePayNow}>
                
                {paymentMethod === 'upi' && (
                  <div style={{ textAlign: 'center', background: 'rgba(255, 255, 255, 0.02)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
                    <p style={{ fontSize: '0.88rem', color: '#9ca3af', marginBottom: '0.5rem' }}>Scan QR Code with any UPI App (Google Pay / PhonePe / Paytm / BHIM)</p>
                    
                    {/* Simulated QR Code */}
                    <div className="qr-code-box">
                      <img 
                        src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=upi://pay?pa=pythoncourse@icici%26pn=PythonClasses%26am=${course.monthlyPrice}`} 
                        alt="UPI QR Code" 
                        style={{ display: 'block', margin: '0 auto' }}
                      />
                    </div>
                    
                    <div className="form-group" style={{ maxWidth: '300px', margin: '0 auto', textAlign: 'left' }}>
                      <label className="form-label">Or enter UPI ID</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        value={upiId} 
                        onChange={e => setUpiId(e.target.value)} 
                        required 
                      />
                    </div>
                  </div>
                )}

                {paymentMethod === 'card' && (
                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
                    <div className="form-group">
                      <label className="form-label">Card Number</label>
                      <input 
                        type="text" 
                        className="form-input" 
                        value={cardNumber} 
                        onChange={e => setCardNumber(e.target.value)} 
                        placeholder="1234 5678 9012 3456" 
                        required 
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                      <div className="form-group">
                        <label className="form-label">Expiry (MM/YY)</label>
                        <input 
                          type="text" 
                          className="form-input" 
                          value={cardExp} 
                          onChange={e => setCardExp(e.target.value)} 
                          placeholder="MM/YY" 
                          required 
                        />
                      </div>
                      <div className="form-group">
                        <label className="form-label">CVV</label>
                        <input 
                          type="password" 
                          className="form-input" 
                          value={cardCvv} 
                          onChange={e => setCardCvv(e.target.value)} 
                          maxLength={4} 
                          required 
                        />
                      </div>
                    </div>
                  </div>
                )}

                {paymentMethod === 'netbanking' && (
                  <div style={{ background: 'rgba(255, 255, 255, 0.02)', padding: '1.25rem', borderRadius: '12px', border: '1px solid var(--border-color)', marginBottom: '1.5rem' }}>
                    <div className="form-group">
                      <label className="form-label">Select Bank</label>
                      <select 
                        className="form-input" 
                        value={selectedBank} 
                        onChange={e => setSelectedBank(e.target.value)}
                        style={{ backgroundColor: '#131a2a', color: 'white' }}
                      >
                        <option value="HDFC Bank">HDFC Bank</option>
                        <option value="State Bank of India (SBI)">State Bank of India (SBI)</option>
                        <option value="ICICI Bank">ICICI Bank</option>
                        <option value="Axis Bank">Axis Bank</option>
                        <option value="Kotak Mahindra Bank">Kotak Mahindra Bank</option>
                      </select>
                    </div>
                  </div>
                )}

                {/* Processing State or Submit Button */}
                {isProcessing ? (
                  <div style={{ textAlign: 'center', padding: '1.5rem' }}>
                    <div style={{ display: 'inline-block', width: '35px', height: '35px', border: '3px solid rgba(56,189,248,0.2)', borderTopColor: '#38bdf8', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
                    <p style={{ marginTop: '0.75rem', color: '#38bdf8', fontWeight: 600 }}>Connecting to Payment Gateway... Please wait</p>
                    <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
                  </div>
                ) : (
                  <button type="submit" className="btn btn-gold btn-lg" style={{ width: '100%' }}>
                    <Lock size={18} /> Pay ₹{course.monthlyPrice} & Complete Enrollment
                  </button>
                )}
              </form>
            </>
          ) : (
            /* Payment Success Screen */
            <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
              <div style={{ 
                width: '70px', 
                height: '70px', 
                background: 'rgba(16, 185, 129, 0.15)', 
                color: '#10b981', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                margin: '0 auto 1.25rem' 
              }}>
                <CheckCircle2 size={40} />
              </div>

              <h3 style={{ color: 'white', fontSize: '1.6rem', marginBottom: '0.5rem' }}>Payment Successful! 🎉</h3>
              <p style={{ color: '#9ca3af', marginBottom: '1.5rem' }}>
                Congratulations! You are now successfully enrolled in <strong>{course.title}</strong>.
              </p>

              {/* Transaction Invoice Box */}
              <div style={{ 
                background: 'rgba(255, 255, 255, 0.03)', 
                border: '1px solid var(--border-color)', 
                borderRadius: '12px', 
                padding: '1.25rem', 
                textAlign: 'left',
                marginBottom: '2rem',
                fontSize: '0.88rem'
              }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#9ca3af' }}>Transaction ID:</span>
                  <strong style={{ color: '#ffe873' }}>{completedTx?.txId}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#9ca3af' }}>Amount Paid:</span>
                  <strong style={{ color: '#10b981' }}>₹{completedTx?.amount}</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <span style={{ color: '#9ca3af' }}>Payment Method:</span>
                  <span style={{ color: 'white' }}>{completedTx?.method}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: '#9ca3af' }}>Doubt Sessions Status:</span>
                  <strong style={{ color: '#38bdf8' }}>{course.doubtSessions} Active</strong>
                </div>
              </div>

              <button 
                className="btn btn-primary btn-lg" 
                style={{ width: '100%' }}
                onClick={() => {
                  onClose();
                  if (onSuccess) onSuccess();
                }}
              >
                Go to Student Portal & Start Learning <ArrowRight size={18} />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
