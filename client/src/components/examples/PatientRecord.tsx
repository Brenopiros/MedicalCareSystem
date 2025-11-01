import PatientRecord from '../dashboard/PatientRecord'

export default function PatientRecordExample() {
  return (
    <div className="p-6 space-y-4 max-w-2xl">
      <PatientRecord
        title="Annual Physical Examination"
        date="Nov 10, 2025"
        doctor="Sarah Johnson"
        category="Consultation"
        notes="Patient in good health. All vitals normal. Recommended annual follow-up."
      />
      <PatientRecord
        title="Blood Test Results"
        date="Nov 8, 2025"
        doctor="Michael Chen"
        category="Lab Results"
        notes="All values within normal range. Cholesterol slightly elevated."
      />
      <PatientRecord
        title="Antibiotic Prescription"
        date="Nov 5, 2025"
        doctor="Sarah Johnson"
        category="Prescription"
        notes="Amoxicillin 500mg, 3 times daily for 7 days"
      />
    </div>
  )
}
