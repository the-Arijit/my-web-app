import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  Copy,
  Check,
  ExternalLink,
  Plus
} from 'lucide-react';
import {
  ROOM_TIERS,
  MENU_ITEMS,
  BANQUET_PLANS,
  DISTANCE_DATA,
  POLICY_DATA,
  HOTEL_INFO,
  MenuItem
} from '../data/hotelData.ts';

interface DataTablesSectionProps {
  onAddToCart: (item: MenuItem) => void;
  onShowToast: (msg: string) => void;
}

type TableTab = 'rooms' | 'menu' | 'banquet' | 'distances' | 'policies' | 'contacts';

export const DataTablesSection: React.FC<DataTablesSectionProps> = ({ onAddToCart, onShowToast }) => {
  const [activeTab, setActiveTab] = useState<TableTab>('rooms');
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [copied, setCopied] = useState<boolean>(false);

  const filteredRooms = useMemo(
    () =>
      ROOM_TIERS.filter(
        (r) =>
          r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          r.tier.toLowerCase().includes(searchTerm.toLowerCase()) ||
          r.features.some((f) => f.toLowerCase().includes(searchTerm.toLowerCase()))
      ),
    [searchTerm]
  );

  const filteredMenu = useMemo(
    () =>
      MENU_ITEMS.filter(
        (m) =>
          m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          m.categoryLabel.toLowerCase().includes(searchTerm.toLowerCase()) ||
          m.description.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [searchTerm]
  );

  const filteredBanquet = useMemo(
    () =>
      BANQUET_PLANS.filter(
        (b) =>
          b.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          b.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
          b.highlights.some((h) => h.toLowerCase().includes(searchTerm.toLowerCase()))
      ),
    [searchTerm]
  );

  const filteredDistances = useMemo(
    () =>
      DISTANCE_DATA.filter(
        (d) =>
          d.landmark.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          d.notes.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [searchTerm]
  );

  const filteredPolicies = useMemo(
    () =>
      POLICY_DATA.filter(
        (p) =>
          p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
          p.details.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [searchTerm]
  );

  const contactDirectory = [
    {
      department: 'Front Desk & Room Reservations',
      contact: HOTEL_INFO.phonePrimary,
      type: 'Phone / WhatsApp',
      hours: HOTEL_INFO.frontDeskHours,
      notes: 'Direct 15–20% discounts, check-in assistance, tariffs'
    },
    {
      department: 'Mini-Banquet & Group Booking Desk',
      contact: HOTEL_INFO.phoneSecondary,
      type: 'Phone / WhatsApp',
      hours: '9:00 AM – 9:00 PM',
      notes: 'Weddings, corporate meetings, birthday parties, bulk packages'
    },
    {
      department: 'Mango Leaf Restaurant & Takeaway',
      contact: HOTEL_INFO.phoneLandline,
      type: 'Landline Calling',
      hours: HOTEL_INFO.diningHours,
      notes: 'Table booking, parcel takeaway, North Indian, Bengali & Chinese dining'
    },
    {
      department: 'General Manager Office (Email)',
      contact: HOTEL_INFO.email,
      type: 'Official Email',
      hours: '24/7 Monitored',
      notes: 'Corporate tie-ups, billing invoices, guest feedback'
    }
  ];

  const filteredContacts = useMemo(
    () =>
      contactDirectory.filter(
        (c) =>
          c.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
          c.notes.toLowerCase().includes(searchTerm.toLowerCase())
      ),
    [searchTerm]
  );

  const handleExportCSV = () => {
    let headers: string[] = [];
    let rows: string[][] = [];
    const filename = `hotel_mango_leaf_${activeTab}.csv`;

    if (activeTab === 'rooms') {
      headers = ['Category', 'Tier', 'Area', 'Bed Type', 'Direct Rate', 'OTA Price', 'Savings', 'Features'];
      rows = filteredRooms.map((r) => [
        `"${r.name}"`,
        `"${r.tier}"`,
        `"${r.area}"`,
        `"${r.bedType}"`,
        `"₹${r.directPrice}"`,
        `"₹${r.otaPrice}"`,
        `"₹${r.savings}"`,
        `"${r.features.join('; ')}"`
      ]);
    } else if (activeTab === 'menu') {
      headers = ['Dish Name', 'Category', 'Diet', 'Price', 'Description'];
      rows = filteredMenu.map((m) => [
        `"${m.name}"`,
        `"${m.categoryLabel}"`,
        `"${m.diet}"`,
        `"₹${m.price}"`,
        `"${m.description}"`
      ]);
    } else if (activeTab === 'banquet') {
      headers = ['Plan Name', 'Type', 'Price Per Plate', 'Buffet Highlights'];
      rows = filteredBanquet.map((b) => [
        `"${b.name}"`,
        `"${b.type}"`,
        `"₹${b.pricePerPlate}"`,
        `"${b.highlights.join('; ')}"`
      ]);
    } else if (activeTab === 'distances') {
      headers = ['Landmark', 'Category', 'Distance', 'Travel Time', 'Notes'];
      rows = filteredDistances.map((d) => [
        `"${d.landmark}"`,
        `"${d.category}"`,
        `"${d.distance}"`,
        `"${d.timeEstimate}"`,
        `"${d.notes}"`
      ]);
    } else if (activeTab === 'policies') {
      headers = ['Category', 'Rule Title', 'Policy Details'];
      rows = filteredPolicies.map((p) => [`"${p.category}"`, `"${p.title}"`, `"${p.details}"`]);
    } else {
      headers = ['Department', 'Contact', 'Type', 'Hours', 'Notes'];
      rows = filteredContacts.map((c) => [
        `"${c.department}"`,
        `"${c.contact}"`,
        `"${c.type}"`,
        `"${c.hours}"`,
        `"${c.notes}"`
      ]);
    }

    const csvString = [headers.join(','), ...rows.map((e) => e.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onShowToast(`Exported ${filename}`);
  };

  const handleCopyTable = () => {
    let text = '';
    if (activeTab === 'rooms') {
      text = filteredRooms
        .map((r) => `${r.name}\t${r.area}\t₹${r.directPrice}/nt\tOTA: ₹${r.otaPrice}\tSave ₹${r.savings}`)
        .join('\n');
    } else if (activeTab === 'menu') {
      text = filteredMenu.map((m) => `${m.name}\t${m.categoryLabel}\t${m.diet}\t₹${m.price}`).join('\n');
    } else if (activeTab === 'banquet') {
      text = filteredBanquet.map((b) => `${b.name}\t₹${b.pricePerPlate}/plate\t${b.type}`).join('\n');
    } else if (activeTab === 'distances') {
      text = filteredDistances.map((d) => `${d.landmark}\t${d.distance}\t${d.timeEstimate}`).join('\n');
    } else if (activeTab === 'policies') {
      text = filteredPolicies.map((p) => `${p.title}\t${p.details}`).join('\n');
    } else {
      text = filteredContacts.map((c) => `${c.department}\t${c.contact}\t${c.hours}`).join('\n');
    }

    navigator.clipboard.writeText(text);
    setCopied(true);
    onShowToast('Table data copied to clipboard');
    setTimeout(() => setCopied(false), 2000);
  };

  const tabOptions: { id: TableTab; label: string }[] = [
    { id: 'rooms', label: `Rooms & Tariffs (${ROOM_TIERS.length})` },
    { id: 'menu', label: `Food Menu (${MENU_ITEMS.length})` },
    { id: 'banquet', label: `Banquet Plans (${BANQUET_PLANS.length})` },
    { id: 'distances', label: `Distances (${DISTANCE_DATA.length})` },
    { id: 'policies', label: `House Rules (${POLICY_DATA.length})` },
    { id: 'contacts', label: 'Contacts Directory' }
  ];

  return (
    <section id="data-tables" className="relative bg-transparent text-[#231F1C] py-20 arch-grid-light">
      <div className="max-w-[1320px] mx-auto px-6 lg:px-10">
        {/* Editorial Heading & Export Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#8C6239] font-semibold mb-2">
              PARSED PROPERTY DIRECTORY
            </p>
            <h2
              className="font-serif-editorial font-normal text-[#231F1C]"
              style={{ fontSize: 'clamp(2.15rem, 3.8vw, 3.15rem)' }}
            >
              Clean Hotel Data Tables
            </h2>
            <p className="text-xs sm:text-sm text-[#5C5147] mt-1 max-w-2xl">
              Accurate specifications, direct vs OTA room rates, dining items, banquet plans, landmarks, and check-in
              policies parsed into a clean, searchable table interface.
            </p>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleExportCSV}
              className="px-4 py-2.5 rounded-full bg-white/85 hover:bg-white border border-[#DECDB6] text-[#231F1C] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              <Download className="w-3.5 h-3.5 text-[#8C6239]" />
              <span>Export CSV</span>
            </button>
            <button
              type="button"
              onClick={handleCopyTable}
              className="px-4 py-2.5 rounded-full bg-white/85 hover:bg-white border border-[#DECDB6] text-[#231F1C] text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap shadow-xs"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-700" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#8C6239]" />
                  <span>Copy Table</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Translucent Frosted Table Container */}
        <div className="glass-bar-light border border-white/90 rounded-2xl shadow-[0_20px_50px_rgba(15,23,42,0.06)] p-4 sm:p-6">
          {/* Segmented Filter Tabs + Search Input */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-slate-200/80">
            <div className="flex flex-wrap items-center gap-1.5">
              {tabOptions.map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-[#2C241E] text-[#FAF6EF] shadow-sm'
                      : 'bg-white/80 text-[#5C5147] hover:text-[#231F1C] border border-[#E4D7C5]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative min-w-[240px]">
              <Search className="w-4 h-4 text-[#8C6239] absolute left-3.5 top-2.5 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Filter ${activeTab}...`}
                className="w-full bg-white/90 border border-[#E4D7C5] rounded-full pl-9 pr-8 py-2 text-xs text-[#231F1C] focus:outline-none focus:border-[#8C6239]"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm('')}
                  className="absolute right-3 top-2 text-xs text-slate-400 hover:text-slate-700 cursor-pointer"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* TABLE VIEWS */}
          <div className="overflow-x-auto mt-4">
            {activeTab === 'rooms' && (
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    <th className="py-3 px-4">Room Category</th>
                    <th className="py-3 px-4">Dimensions</th>
                    <th className="py-3 px-4">Bed Type</th>
                    <th className="py-3 px-4">Direct Rate</th>
                    <th className="py-3 px-4">OTA Rate</th>
                    <th className="py-3 px-4">Direct Savings</th>
                    <th className="py-3 px-4">Amenities</th>
                    <th className="py-3 px-4 text-right">Booking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 tabular-nums">
                  {filteredRooms.map((room) => (
                    <tr key={room.id} className="hover:bg-white/80 transition-colors">
                      <td className="py-4 px-4">
                        <span className="font-semibold text-slate-900 block">{room.name}</span>
                        <span className="text-[11px] text-[#8C6239]">{room.tier}</span>
                      </td>
                      <td className="py-4 px-4 text-slate-600 whitespace-nowrap">{room.area}</td>
                      <td className="py-4 px-4 text-slate-700 whitespace-nowrap">{room.bedType}</td>
                      <td className="py-4 px-4 font-bold text-slate-900 whitespace-nowrap">
                        ₹{room.directPrice.toLocaleString('en-IN')}/nt
                      </td>
                      <td className="py-4 px-4 text-slate-400 line-through whitespace-nowrap">
                        ₹{room.otaPrice.toLocaleString('en-IN')}
                      </td>
                      <td className="py-4 px-4 font-semibold text-emerald-700 whitespace-nowrap">
                        Save ₹{room.savings} ({Math.round((room.savings / room.otaPrice) * 100)}%)
                      </td>
                      <td className="py-4 px-4 text-xs text-slate-600 max-w-xs">
                        {room.features.slice(0, 3).join(' · ')}
                      </td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <a
                          href={`https://wa.me/${HOTEL_INFO.whatsappNumber}?text=I%20would%20like%20to%20book%20the%20${encodeURIComponent(
                            room.name
                          )}%20(Rs.${room.directPrice})%20at%20Hotel%20Mango%20Leaf.`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block px-3.5 py-1.5 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 text-xs font-semibold transition-colors"
                        >
                          Book Direct
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'menu' && (
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    <th className="py-3 px-4">Dish Name</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Diet</th>
                    <th className="py-3 px-4">Price</th>
                    <th className="py-3 px-4">Description</th>
                    <th className="py-3 px-4 text-right">Order Query</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 tabular-nums">
                  {filteredMenu.map((item) => (
                    <tr key={item.id} className="hover:bg-white/80 transition-colors">
                      <td className="py-3.5 px-4 font-semibold text-slate-900 whitespace-nowrap">{item.name}</td>
                      <td className="py-3.5 px-4 text-slate-600 whitespace-nowrap">{item.categoryLabel}</td>
                      <td className="py-3.5 px-4 text-xs font-semibold text-slate-700 whitespace-nowrap">
                        {item.diet}
                      </td>
                      <td className="py-3.5 px-4 font-bold text-slate-900 whitespace-nowrap">₹{item.price}</td>
                      <td className="py-3.5 px-4 text-xs text-slate-600 max-w-md">{item.description}</td>
                      <td className="py-3.5 px-4 text-right whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => onAddToCart(item)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#F6C290] hover:bg-[#f2b579] text-slate-900 text-xs font-semibold cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Add</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'banquet' && (
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    <th className="py-3 px-4">Banquet Plan</th>
                    <th className="py-3 px-4">Tier</th>
                    <th className="py-3 px-4">Rate Per Plate</th>
                    <th className="py-3 px-4">Capacity</th>
                    <th className="py-3 px-4">Buffet Inclusions</th>
                    <th className="py-3 px-4 text-right">Inquiry</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 tabular-nums">
                  {filteredBanquet.map((plan) => (
                    <tr key={plan.id} className="hover:bg-white/80 transition-colors">
                      <td className="py-4 px-4 font-semibold text-slate-900 whitespace-nowrap">{plan.name}</td>
                      <td className="py-4 px-4 text-slate-600 whitespace-nowrap">{plan.tier}</td>
                      <td className="py-4 px-4 font-bold text-slate-900 whitespace-nowrap">
                        ₹{plan.pricePerPlate} / plate
                      </td>
                      <td className="py-4 px-4 text-slate-600 whitespace-nowrap">30 – 150+ Guests</td>
                      <td className="py-4 px-4 text-xs text-slate-600">{plan.highlights.join(' · ')}</td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <a
                          href={`https://wa.me/${HOTEL_INFO.banquetWhatsAppNumber}?text=Inquiring%20about%20${encodeURIComponent(
                            plan.name
                          )}%20(Rs.${plan.pricePerPlate}/plate).`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-block px-3.5 py-1.5 rounded-full bg-[#2C241E] hover:bg-[#3F332A] text-[#FAF6EF] text-xs font-semibold transition-colors"
                        >
                          Check Dates
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'distances' && (
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    <th className="py-3 px-4">Landmark / Station</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">Distance</th>
                    <th className="py-3 px-4">Travel Time</th>
                    <th className="py-3 px-4">Notes</th>
                    <th className="py-3 px-4 text-right">Maps</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 tabular-nums">
                  {filteredDistances.map((item) => (
                    <tr key={item.id} className="hover:bg-white/80 transition-colors">
                      <td className="py-4 px-4 font-semibold text-slate-900 whitespace-nowrap">{item.landmark}</td>
                      <td className="py-4 px-4 text-slate-600 whitespace-nowrap">{item.category}</td>
                      <td className="py-4 px-4 font-bold text-slate-900 whitespace-nowrap">{item.distance}</td>
                      <td className="py-4 px-4 text-emerald-700 font-semibold whitespace-nowrap">{item.timeEstimate}</td>
                      <td className="py-4 px-4 text-xs text-slate-600">{item.notes}</td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        <a
                          href={`https://maps.google.com/?q=${encodeURIComponent(item.landmark + ' Malda')}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#8C6239] hover:text-[#231F1C]"
                        >
                          <span>Open</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'policies' && (
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    <th className="py-3 px-4">Policy Item</th>
                    <th className="py-3 px-4">Category</th>
                    <th className="py-3 px-4">House Rule Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70">
                  {filteredPolicies.map((pol) => (
                    <tr key={pol.id} className="hover:bg-white/80 transition-colors">
                      <td className="py-4 px-4 font-semibold text-slate-900 whitespace-nowrap">{pol.title}</td>
                      <td className="py-4 px-4 text-slate-600 whitespace-nowrap">{pol.category}</td>
                      <td className="py-4 px-4 text-xs text-slate-600">{pol.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}

            {activeTab === 'contacts' && (
              <table className="w-full text-left text-xs sm:text-sm border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-semibold">
                    <th className="py-3 px-4">Department / Desk</th>
                    <th className="py-3 px-4">Contact</th>
                    <th className="py-3 px-4">Channel</th>
                    <th className="py-3 px-4">Operating Hours</th>
                    <th className="py-3 px-4">Purpose</th>
                    <th className="py-3 px-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/70 tabular-nums">
                  {filteredContacts.map((c, idx) => (
                    <tr key={idx} className="hover:bg-white/80 transition-colors">
                      <td className="py-4 px-4 font-semibold text-slate-900">{c.department}</td>
                      <td className="py-4 px-4 font-medium text-slate-900 whitespace-nowrap">{c.contact}</td>
                      <td className="py-4 px-4 text-slate-600 whitespace-nowrap">{c.type}</td>
                      <td className="py-4 px-4 text-emerald-700 font-medium whitespace-nowrap">{c.hours}</td>
                      <td className="py-4 px-4 text-xs text-slate-600">{c.notes}</td>
                      <td className="py-4 px-4 text-right whitespace-nowrap">
                        {c.contact.includes('@') ? (
                          <a
                            href={`mailto:${c.contact}`}
                            className="inline-block px-3.5 py-1.5 rounded-full bg-[#F6C290] text-slate-900 text-xs font-semibold"
                          >
                            Email
                          </a>
                        ) : (
                          <a
                            href={`tel:${c.contact.replace(/[\s-]+/g, '')}`}
                            className="inline-block px-3.5 py-1.5 rounded-full bg-[#F6C290] text-slate-900 text-xs font-semibold"
                          >
                            Call
                          </a>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
