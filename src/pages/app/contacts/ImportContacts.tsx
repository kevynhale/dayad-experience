import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { UploadCloud, FileText } from 'lucide-react';

export default function ImportContacts() {
  const navigate = useNavigate();

  return (
    <div className="p-8 flex flex-col h-full bg-gray-50">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-3xl font-bold">Import your contacts</h1>
      </div>
      
      {/* Progress Bar */}
      <div className="w-full bg-gray-200 rounded-full h-1.5 mb-8">
        <div className="bg-green-600 h-1.5 rounded-full" style={{ width: '50%' }}></div>
      </div>
      <div className="flex justify-between text-sm font-medium mb-8">
        <span className="text-green-600">1. Upload your file</span>
        <span className="text-gray-500">2. Map your columns</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 flex-1">
        {/* Left Column */}
        <div className="space-y-6">
          <div>
            <h2 className="text-xl font-semibold mb-2">Upload shared contacts</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center bg-white">
              <UploadCloud className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">Drag & drop or <button className="text-green-600 font-semibold">select a CSV file</button> with your contacts.</p>
              <button className="text-green-600 text-sm mt-2">Download our CSV template</button>
            </div>
            <p className="text-sm text-gray-500 mt-2">213,618 shared contacts remaining</p>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Would you like to add these contacts to a group?</label>
            <input 
              type="text" 
              placeholder="Type to search or create a new group"
              className="w-full border border-gray-300 rounded-md px-3 py-2"
            />
          </div>
        </div>

        {/* Right Column */}
        <div>
          <h2 className="text-xl font-semibold mb-4">Guidelines for your CSV import</h2>
          <ul className="space-y-4 text-gray-700">
            <li className="flex items-start"><FileText className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-gray-400" /><span>Put column labels in the **first row** of your CSV.</span></li>
            <li className="flex items-start"><FileText className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-gray-400" /><span>Keep your file under **20,000 rows**.</span></li>
            <li className="flex items-start"><FileText className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-gray-400" /><span>Stick to **1 phone number, email, and address** per contact.</span></li>
            <li className="flex items-start"><FileText className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-gray-400" /><span>Duplicates of existing contacts will be **updated**.</span></li>
            <li className="flex items-start"><FileText className="w-5 h-5 mr-3 mt-1 flex-shrink-0 text-gray-400" /><span>Want extra help or formatting examples? <a href="#" className="text-green-600">Learn more</a></span></li>
          </ul>
          <img src="https://i.imgur.com/5i1z2Hq.png" alt="CSV example" className="mt-6 rounded-md border border-gray-200" />
        </div>
      </div>

      <div className="flex justify-between items-center mt-8 pt-4 border-t">
        <Button variant="ghost" onClick={() => navigate('/app/contacts')}>Back</Button>
        <div className="flex gap-2">
          <Button variant="outline" onClick={() => navigate('/app/contacts')}>Cancel</Button>
          <Button className="bg-[#1b8756] hover:bg-[#176e47]">Next</Button>
        </div>
      </div>
    </div>
  );
}