'use client'

import { useState } from 'react'
import { Eye, EyeOff, Upload } from 'lucide-react'

const roles = [
  { id: 'customer', label: 'Customer', icon: '🛍️', desc: 'Buy products and services' },
  { id: 'seller', label: 'Seller', icon: '🏪', desc: 'Sell products on marketplace' },
  { id: 'logistics', label: 'Logistics', icon: '🚚', desc: 'Provide shipping services' },
  { id: 'affiliate', label: 'Affiliate', icon: '📈', desc: 'Earn commissions promoting' },
  { id: 'author', label: 'Author', icon: '📖', desc: 'Publish e-books' },
  { id: 'job_seeker', label: 'Job Seeker', icon: '💼', desc: 'Find employment' },
  { id: 'employer', label: 'Employer', icon: '👔', desc: 'Post jobs & hire' },
]

const states = [
  'Lagos', 'Abuja', 'Kano', 'Ibadan', 'Benin', 'Port Harcourt',
  'Katsina', 'Kaduna', 'Enugu', 'Oyo', 'Plateau', 'Rivers',
]

export default function Register() {
  const [currentStep, setCurrentStep] = useState(1)
  const [selectedRole, setSelectedRole] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    whatsappNumber: '',
    password: '',
    confirmPassword: '',
    state: '',
    city: '',
    address: '',
    shopName: '',
    shopType: '',
    cacNumber: '',
    nafdacNumber: '',
    companyName: '',
    vehicleTypes: [],
  })
  const [files, setFiles] = useState({
    idDocument: null,
    utilityBill: null,
    profilePhoto: null,
  })

  const handleInputChange = (e: any) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleFileChange = (e: any, fileType: string) => {
    setFiles(prev => ({ ...prev, [fileType]: e.target.files?.[0] }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1)
    } else {
      console.log('Form submitted:', { selectedRole, formData, files })
      alert('Registration submitted! Check console for details.')
    }
  }

  return (
    <div className="min-h-screen bg-light py-12">
      <div className="container-custom max-w-2xl">
        <div className="bg-white rounded-lg shadow-card p-8">
          <h1 className="text-3xl font-bold text-center mb-2">Join Market Republic</h1>
          <p className="text-center text-gray-600 mb-8">Create your account in just a few steps</p>

          {/* Step Indicator */}
          <div className="flex justify-between mb-8">
            {[1, 2, 3, 4].map(step => (
              <div
                key={step}
                className={`flex-1 h-2 mx-1 rounded-full ${
                  step <= currentStep ? 'bg-primary' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>

          <form onSubmit={handleSubmit}>
            {/* Step 1: Role Selection */}
            {currentStep === 1 && (
              <div className="animate-slideUp">
                <h2 className="text-2xl font-bold mb-6">Choose Your Role</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {roles.map(role => (
                    <button
                      key={role.id}
                      type="button"
                      onClick={() => setSelectedRole(role.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        selectedRole === role.id
                          ? 'border-primary bg-orange-50'
                          : 'border-gray-200 hover:border-primary'
                      }`}
                    >
                      <div className="text-3xl mb-2">{role.icon}</div>
                      <p className="font-bold">{role.label}</p>
                      <p className="text-sm text-gray-600">{role.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Basic Info */}
            {currentStep === 2 && (
              <div className="animate-slideUp">
                <h2 className="text-2xl font-bold mb-6">Basic Information</h2>
                <div className="space-y-4">
                  <div>
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      placeholder="John Doe"
                      className="form-input"
                    />
                  </div>
                  <div>
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="john@example.com"
                      className="form-input"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="+234 800 000 0000"
                        className="form-input"
                      />
                    </div>
                    <div>
                      <label className="form-label">WhatsApp Number</label>
                      <input
                        type="tel"
                        name="whatsappNumber"
                        value={formData.whatsappNumber}
                        onChange={handleInputChange}
                        placeholder="+234 800 000 0000"
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">Password</label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          value={formData.password}
                          onChange={handleInputChange}
                          placeholder="••••••••"
                          className="form-input"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-2.5 text-gray-400"
                        >
                          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="form-label">Confirm Password</label>
                      <input
                        type="password"
                        name="confirmPassword"
                        value={formData.confirmPassword}
                        onChange={handleInputChange}
                        placeholder="••••••••"
                        className="form-input"
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Location & Role-Specific */}
            {currentStep === 3 && (
              <div className="animate-slideUp">
                <h2 className="text-2xl font-bold mb-6">Location & Details</h2>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">State</label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className="form-input"
                      >
                        <option value="">Select State</option>
                        {states.map(state => (
                          <option key={state} value={state}>{state}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="form-label">City</label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        placeholder="Your city"
                        className="form-input"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder="Full address"
                      rows={3}
                      className="form-input"
                    />
                  </div>

                  {/* Role-specific fields */}
                  {selectedRole === 'seller' && (
                    <>
                      <div>
                        <label className="form-label">Shop Name</label>
                        <input
                          type="text"
                          name="shopName"
                          value={formData.shopName}
                          onChange={handleInputChange}
                          placeholder="Your shop name"
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label className="form-label">Shop Type</label>
                        <select
                          name="shopType"
                          value={formData.shopType}
                          onChange={handleInputChange}
                          className="form-input"
                        >
                          <option value="">Select type</option>
                          <option value="retail">Retail</option>
                          <option value="wholesale">Wholesale</option>
                          <option value="services">Services</option>
                        </select>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="form-label">CAC Number (optional)</label>
                          <input
                            type="text"
                            name="cacNumber"
                            value={formData.cacNumber}
                            onChange={handleInputChange}
                            className="form-input"
                          />
                        </div>
                        <div>
                          <label className="form-label">NAFDAC Number (optional)</label>
                          <input
                            type="text"
                            name="nafdacNumber"
                            value={formData.nafdacNumber}
                            onChange={handleInputChange}
                            className="form-input"
                          />
                        </div>
                      </div>
                    </>
                  )}

                  {selectedRole === 'logistics' && (
                    <>
                      <div>
                        <label className="form-label">Company Name</label>
                        <input
                          type="text"
                          name="companyName"
                          value={formData.companyName}
                          onChange={handleInputChange}
                          placeholder="Your company name"
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label className="form-label">Vehicle Types</label>
                        <div className="space-y-2">
                          {['Dispatch', 'Van', 'Tipper', 'Trailer'].map(type => (
                            <label key={type} className="flex items-center">
                              <input
                                type="checkbox"
                                value={type}
                                onChange={(e) => {
                                  if (e.target.checked) {
                                    setFormData(prev => ({
                                      ...prev,
                                      vehicleTypes: [...prev.vehicleTypes, type]
                                    }))
                                  }
                                }}
                                className="mr-2"
                              />
                              <span>{type}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Step 4: Documents & Verification */}
            {currentStep === 4 && (
              <div className="animate-slideUp">
                <h2 className="text-2xl font-bold mb-6">Verification Documents</h2>
                <div className="space-y-6">
                  <div>
                    <label className="form-label">Profile Photo</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <Upload className="mx-auto mb-2 text-gray-400" size={32} />
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileChange(e, 'profilePhoto')}
                        className="hidden"
                        id="profilePhoto"
                      />
                      <label htmlFor="profilePhoto" className="cursor-pointer">
                        <p className="text-sm text-gray-600">
                          {files.profilePhoto?.name || 'Click to upload profile photo'}
                        </p>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="form-label">ID Document (Passport, National ID, Driver's License)</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <Upload className="mx-auto mb-2 text-gray-400" size={32} />
                      <input
                        type="file"
                        accept="image/*, application/pdf"
                        onChange={(e) => handleFileChange(e, 'idDocument')}
                        className="hidden"
                        id="idDocument"
                      />
                      <label htmlFor="idDocument" className="cursor-pointer">
                        <p className="text-sm text-gray-600">
                          {files.idDocument?.name || 'Click to upload ID document'}
                        </p>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Utility Bill (for address verification)</label>
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                      <Upload className="mx-auto mb-2 text-gray-400" size={32} />
                      <input
                        type="file"
                        accept="image/*, application/pdf"
                        onChange={(e) => handleFileChange(e, 'utilityBill')}
                        className="hidden"
                        id="utilityBill"
                      />
                      <label htmlFor="utilityBill" className="cursor-pointer">
                        <p className="text-sm text-gray-600">
                          {files.utilityBill?.name || 'Click to upload utility bill'}
                        </p>
                      </label>
                    </div>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg">
                    <p className="text-sm text-blue-800">
                      ✓ All documents are encrypted and verified by our AI system
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8">
              <button
                type="button"
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
                className="btn-outline px-6 py-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Back
              </button>
              <button
                type="submit"
                className="btn-primary px-6 py-2"
              >
                {currentStep === 4 ? 'Complete Registration' : 'Next'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
