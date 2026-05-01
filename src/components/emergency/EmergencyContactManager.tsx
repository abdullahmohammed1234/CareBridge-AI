import { useState } from 'react';
import { db, EmergencyContact } from '@/src/lib/db';
import { useLiveQuery } from 'dexie-react-hooks';
import { Plus, Phone, Trash2, Heart, Shield, User, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { nanoid } from 'nanoid';

export default function EmergencyContactManager() {
  const contacts = useLiveQuery(() => db.emergencyContacts.toArray()) || [];
  const [isOpen, setIsOpen] = useState(false);
  const [newContact, setNewContact] = useState<Partial<EmergencyContact>>({
    name: '',
    number: '',
    relationship: '',
    isPrimary: false
  });

  const handleAdd = async () => {
    if (!newContact.name || !newContact.number) {
      toast.error('Please fill in name and number');
      return;
    }

    try {
      await db.emergencyContacts.add({
        ...newContact as EmergencyContact,
        id: nanoid()
      });
      setIsOpen(false);
      setNewContact({ name: '', number: '', relationship: '', isPrimary: false });
      toast.success('Emergency contact added');
    } catch (err) {
      toast.error('Failed to add contact');
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await db.emergencyContacts.delete(id);
      toast.success('Contact removed');
    } catch (err) {
      console.error("Failed to delete contact:", err);
      toast.error('Failed to remove contact');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-xl font-black text-red-900 uppercase tracking-tighter flex items-center gap-2">
          <Heart size={24} className="text-red-600" /> Life-line Contacts
        </h3>
          <Dialog open={isOpen} onOpenChange={setIsOpen}>
            <DialogTrigger
              render={
                <button
                  type="button"
                  className="bg-red-600 hover:bg-red-700 rounded-2xl h-10 px-4 font-bold uppercase text-[10px] tracking-widest text-white flex items-center justify-center transition-colors"
                >
                  <Plus size={16} className="mr-2" /> Add New
                </button>
              }
            />
          <DialogContent className="rounded-[32px] border-none shadow-2xl p-8">
            <DialogHeader>
              <DialogTitle className="text-2xl font-black tracking-tighter uppercase text-red-900">Add Emergency Pulse</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Full Name</label>
                <Input 
                  value={newContact.name}
                  onChange={e => setNewContact({...newContact, name: e.target.value})}
                  className="h-14 rounded-2xl bg-gray-50 border-gray-100" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Phone Number</label>
                <Input 
                  value={newContact.number}
                  onChange={e => setNewContact({...newContact, number: e.target.value})}
                  className="h-14 rounded-2xl bg-gray-50 border-gray-100" 
                  placeholder="+1..."
                />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase text-gray-400 tracking-widest">Relationship</label>
                <Input 
                  value={newContact.relationship}
                  onChange={e => setNewContact({...newContact, relationship: e.target.value})}
                  className="h-14 rounded-2xl bg-gray-50 border-gray-100"
                  placeholder="e.g. Spouse, Doctor"
                />
              </div>
              <Button onClick={handleAdd} className="w-full h-14 bg-red-600 hover:bg-red-700 rounded-2xl font-black uppercase tracking-widest mt-4">
                Verify & Save
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {contacts.length === 0 && (
            <div className="p-8 text-center border-2 border-dashed border-red-100 rounded-[32px] bg-red-50/20">
                <Shield size={40} className="mx-auto text-red-100 mb-2" />
                <p className="text-red-800 font-bold tracking-tight lowercase">No emergency contacts saved yet.</p>
            </div>
        )}
        {contacts.map((contact) => (
          <Card key={contact.id} className="rounded-3xl border-red-50 shadow-sm overflow-hidden group hover:border-red-200 transition-all bg-white">
            <CardContent className="p-5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-red-50 text-red-600 rounded-2xl flex items-center justify-center">
                  <User size={28} />
                </div>
                <div>
                  <h4 className="font-black text-gray-900 tracking-tight leading-none mb-1 uppercase">{contact.name}</h4>
                  <p className="text-[10px] text-red-600 font-black uppercase tracking-widest opacity-60">
                    {contact.relationship} • {contact.number}
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="icon" variant="ghost" className="h-12 w-12 rounded-2xl text-red-600 bg-red-50 hover:bg-red-100">
                    <Phone size={20} />
                </Button>
                <Button 
                    size="icon" 
                    variant="ghost" 
                    onClick={() => handleDelete(contact.id!)}
                    className="h-12 w-12 rounded-2xl text-gray-300 hover:text-red-600 transition-colors"
                >
                    <Trash2 size={20} />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
