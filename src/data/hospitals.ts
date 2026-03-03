export interface Hospital {
    id: string;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
    specialties: string[];
    rating: number;
    phone: string;
}

// Comprehensive list — sorted by region
// The app will sort by GPS distance from the user's REAL location at runtime
export const HOSPITALS: Hospital[] = [
    // ── Chennai ─────────────────────────────────────────────────
    {
        id: 'ch1',
        name: 'Apollo Speciality Cancer Hospital',
        address: 'No 380, Arcot Road, Vadapalani, Chennai',
        latitude: 13.0510,
        longitude: 80.2118,
        specialties: ['Oncology', 'Radiation Therapy', 'Surgery', 'Bone Marrow Transplant'],
        rating: 4.9,
        phone: '+91-44-4205-1000',
    },
    {
        id: 'ch2',
        name: 'Cancer Institute (WIA)',
        address: 'Adyar, Chennai, Tamil Nadu 600020',
        latitude: 13.0035,
        longitude: 80.2555,
        specialties: ['Surgical Oncology', 'Chemotherapy', 'Radiation', 'Palliative Care'],
        rating: 4.7,
        phone: '+91-44-2491-4149',
    },
    {
        id: 'ch3',
        name: 'Vijaya Cancer Institute',
        address: 'Vadapalani, Chennai, Tamil Nadu',
        latitude: 13.0525,
        longitude: 80.2130,
        specialties: ['Medical Oncology', 'Head & Neck Cancer', 'Gynecological Oncology'],
        rating: 4.6,
        phone: '+91-44-2364-6501',
    },
    {
        id: 'ch4',
        name: 'Fortis Malar Hospital – Oncology',
        address: '52 1st Main Rd, Gandhi Nagar, Adyar, Chennai',
        latitude: 13.0067,
        longitude: 80.2563,
        specialties: ['Breast Cancer', 'Lung Cancer', 'Prostate Cancer', 'Immunotherapy'],
        rating: 4.6,
        phone: '+91-44-4289-2222',
    },
    {
        id: 'ch5',
        name: 'MIOT International Cancer Care',
        address: '4/112, Mount Poonamallee Road, Manapakkam, Chennai',
        latitude: 13.0143,
        longitude: 80.1683,
        specialties: ['Robotic Surgery', 'Radiation Oncology', 'Neuro Oncology'],
        rating: 4.5,
        phone: '+91-44-4200-2288',
    },
    {
        id: 'ch6',
        name: 'Gleneagles Global Health City – Oncology',
        address: 'No 439, Cheran Nagar, Perumbakkam, Chennai',
        latitude: 12.9153,
        longitude: 80.2014,
        specialties: ['Liver Cancer', 'Blood Cancer', 'Pediatric Oncology'],
        rating: 4.5,
        phone: '+91-44-4477-7000',
    },
    {
        id: 'ch7',
        name: 'SRM Hospital Cancer Centre',
        address: 'SRM Nagar, Kattankulathur, Chennai',
        latitude: 12.7355,
        longitude: 80.0567,
        specialties: ['Oncology', 'Chemotherapy', 'Pathology Lab'],
        rating: 4.3,
        phone: '+91-44-2745-6000',
    },
    {
        id: 'ch8',
        name: 'MV Hospital Oncology Wing',
        address: '4, West Mada Church Road, Royapuram, Chennai',
        latitude: 13.1125,
        longitude: 80.2859,
        specialties: ['Colorectal Cancer', 'Gastric Cancer', 'Medical Oncology'],
        rating: 4.2,
        phone: '+91-44-2595-4444',
    },
    // ── Hyderabad (shown when user is in Hyderabad) ──────────────
    {
        id: 'hy1',
        name: 'Apollo Cancer Centre – Jubilee Hills',
        address: 'Jubilee Hills, Hyderabad, Telangana',
        latitude: 17.4265,
        longitude: 78.4089,
        specialties: ['Oncology', 'Radiation Therapy', 'Surgery'],
        rating: 4.8,
        phone: '+91-40-2360-7777',
    },
    {
        id: 'hy2',
        name: 'Basavatarakam Cancer Hospital',
        address: 'Banjara Hills Road No 14, Hyderabad',
        latitude: 17.4239,
        longitude: 78.4480,
        specialties: ['Medical Oncology', 'Chemotherapy', 'Palliative Care'],
        rating: 4.7,
        phone: '+91-40-2355-9999',
    },
    {
        id: 'hy3',
        name: 'MNJ Institute of Oncology',
        address: 'Lakdi Ka Pool, Hyderabad, Telangana',
        latitude: 17.3916,
        longitude: 78.4741,
        specialties: ['Surgical Oncology', 'Radiation', 'Government Cancer Centre'],
        rating: 4.3,
        phone: '+91-40-2460-0151',
    },
    {
        id: 'hy4',
        name: 'Yashoda Cancer Institute',
        address: 'Somajiguda, Hyderabad, Telangana',
        latitude: 17.4252,
        longitude: 78.4628,
        specialties: ['Breast Cancer', 'Lung Cancer', 'Immunotherapy'],
        rating: 4.6,
        phone: '+91-40-4567-4567',
    },
    // ── Bangalore ────────────────────────────────────────────────
    {
        id: 'bl1',
        name: 'HCG Cancer Centre – Bangalore',
        address: 'HCG Tower, Kalyan Nagar, Bengaluru',
        latitude: 13.0218,
        longitude: 77.6383,
        specialties: ['Oncology', 'Proton Therapy', 'BMT'],
        rating: 4.8,
        phone: '+91-80-4069-0100',
    },
    {
        id: 'bl2',
        name: 'Kidwai Memorial Institute of Oncology',
        address: 'Dr M H Marigowda Road, Bangalore',
        latitude: 12.9354,
        longitude: 77.5855,
        specialties: ['Surgical Oncology', 'Radiation', 'Chemotherapy'],
        rating: 4.6,
        phone: '+91-80-2659-4000',
    },
    // ── Mumbai ────────────────────────────────────────────────────
    {
        id: 'mu1',
        name: 'Tata Memorial Centre',
        address: 'Dr E Borges Road, Parel, Mumbai',
        latitude: 18.9988,
        longitude: 72.8421,
        specialties: ['All Cancers', 'Research', 'Radiation', 'Immunotherapy'],
        rating: 4.9,
        phone: '+91-22-2417-7000',
    },
];
