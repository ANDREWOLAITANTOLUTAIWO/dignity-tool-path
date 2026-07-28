import type { Recipient, AssetRequest, Agent, ImpactMilestone, Contribution, VendorBreakdown, User } from "@/types";

export const mockUsers: User[] = [
  { id: "u1", name: "You (Sponsor)", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=sponsor", role: "sponsor", country: "Global", bio: "Passionate about empowering others" },
  { id: "u2", name: "Amara Okafor", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=amara", role: "recipient", country: "Nigeria", bio: "Seamstress & mother of three" },
  { id: "u3", name: "Carlos Mendez", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=agent", role: "agent", country: "Guatemala", bio: "Community champion serving 15 villages" },
];

export const mockRecipients: Recipient[] = [
  { id: "r1", name: "Amara Okafor", age: 34, location: "Lagos, Nigeria", country: "Nigeria", photo: "https://api.dicebear.com/9.x/avataaars/svg?seed=amara", story: "Amara is a skilled seamstress who learned tailoring from her grandmother. She dreams of opening her own fashion workshop but lacks an industrial sewing machine. With three children to support, she currently rents machine time at a premium.", occupation: "Seamstress", familySize: 4, verified: true, agentId: "a1" },
  { id: "r2", name: "Rajesh Patel", age: 28, location: "Mumbai, India", country: "India", photo: "https://api.dicebear.com/9.x/avataaars/svg?seed=rajesh", story: "Rajesh completed a coding bootcamp but cannot afford a laptop to apply for remote developer jobs. He currently works at an internet cafe doing data entry, earning barely enough to support his parents.", occupation: "Aspiring Developer", familySize: 3, verified: true },
  { id: "r3", name: "Maria Hernandez", age: 41, location: "Antigua, Guatemala", country: "Guatemala", photo: "https://api.dicebear.com/9.x/avataaars/svg?seed=maria", story: "Maria runs a small food stall but spends 40% of her income renting a blender and industrial mixer. Owning her own equipment would let her double production and hire her sister.", occupation: "Food Vendor", familySize: 5, verified: true, agentId: "a1" },
  { id: "r4", name: "Grace Wanjiku", age: 26, location: "Nairobi, Kenya", country: "Kenya", photo: "https://api.dicebear.com/9.x/avataaars/svg?seed=grace", story: "Grace is a bicycle courier who walks 8km daily to deliver packages. A cargo bike would let her triple her delivery capacity and serve farther neighborhoods.", occupation: "Courier", familySize: 2, verified: true },
  { id: "r5", name: "Fatima Al-Rashid", age: 39, location: "Manila, Philippines", country: "Philippines", photo: "https://api.dicebear.com/9.x/avataaars/svg?seed=fatima", story: "Fatima's blender business collapsed when her equipment broke. She wants to restart with a commercial-grade blender to supply smoothies to local schools.", occupation: "Small Business Owner", familySize: 4, verified: true },
  { id: "r6", name: "Carlos Santos", age: 32, location: "Bogotá, Colombia", country: "Colombia", photo: "https://api.dicebear.com/9.x/avataaars/svg?seed=carlos", story: "Carlos is a self-taught repair technician who needs a laptop to manage inventory, learn advanced repair techniques, and grow his mobile repair service.", occupation: "Repair Technician", familySize: 3, verified: true, agentId: "a2" },
  { id: "r7", name: "Nkechi Eze", age: 45, location: "Abuja, Nigeria", country: "Nigeria", photo: "https://api.dicebear.com/9.x/avataaars/svg?seed=nkechi", story: "Nkechi grows vegetables on a small plot and walks 3 hours to market. A cargo bike would let her transport more produce and sell at better prices.", occupation: "Farmer", familySize: 6, verified: true },
];

export const mockAssetRequests: AssetRequest[] = [
  { id: "ar1", recipientId: "r1", assetName: "Industrial Sewing Machine", category: "sewing", description: "Heavy-duty industrial sewing machine with zigzag and straight stitch capabilities, perfect for garment production.", targetAmount: 580, fundedAmount: 420, vendorName: "Singer Nigeria Ltd", vendorLocation: "Lagos, Nigeria", urgency: "high", status: "pending", createdAt: "2025-11-10", imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=sewing", impactProjection: "Expected income increase of 3x within 6 months" },
  { id: "ar2", recipientId: "r2", assetName: "Refurbished Laptop", category: "tech", description: "ThinkPad T480 with 16GB RAM, 512GB SSD, ideal for coding, web development, and remote job applications.", targetAmount: 450, fundedAmount: 180, vendorName: "TechCare India", vendorLocation: "Mumbai, India", urgency: "high", status: "pending", createdAt: "2025-11-28", imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=laptop", impactProjection: "Access to remote developer jobs — average salary 4x current income" },
  { id: "ar3", recipientId: "r3", assetName: "Commercial Blender & Mixer", category: "cooking", description: "Vitamix-style commercial blender plus heavy-duty stand mixer for food production and catering.", targetAmount: 320, fundedAmount: 320, vendorName: "ElectroGuate", vendorLocation: "Antigua, Guatemala", urgency: "medium", status: "funded", createdAt: "2025-10-05", imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=blender", impactProjection: "Production capacity +100%, ability to hire 1 employee" },
  { id: "ar4", recipientId: "r4", assetName: "Cargo Bicycle", category: "transport", description: "Electric-assist cargo bike with 200kg capacity, perfect for delivery service and market transport.", targetAmount: 720, fundedAmount: 250, vendorName: "EcoRide Kenya", vendorLocation: "Nairobi, Kenya", urgency: "medium", status: "pending", createdAt: "2025-12-01", imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=bicycle", impactProjection: "Delivery capacity tripled, new neighborhoods served" },
  { id: "ar5", recipientId: "r5", assetName: "Commercial Blender", category: "cooking", description: "1.5HP commercial blender for smoothie production and food processing, stainless steel container.", targetAmount: 290, fundedAmount: 290, vendorName: "Manila Kitchen Supply", vendorLocation: "Manila, Philippines", urgency: "high", status: "dispatched", createdAt: "2025-09-15", imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=blender2", impactProjection: "School supply contract worth $200/month" },
  { id: "ar6", recipientId: "r6", assetName: "Refurbished Laptop", category: "tech", description: "Dell Latitude with 8GB RAM, 256GB SSD, pre-loaded with repair diagnostic software.", targetAmount: 380, fundedAmount: 120, vendorName: "TechBogotá", vendorLocation: "Bogotá, Colombia", urgency: "low", status: "pending", createdAt: "2025-12-10", imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=laptop2", impactProjection: "Enable inventory management and online booking system" },
  { id: "ar7", recipientId: "r7", assetName: "Cargo Bicycle", category: "transport", description: "Heavy-duty cargo bicycle with large front basket, ideal for farm produce transport to market.", targetAmount: 520, fundedAmount: 0, vendorName: "GreenRide Nigeria", vendorLocation: "Abuja, Nigeria", urgency: "high", status: "pending", createdAt: "2025-12-15", imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=bicycle2", impactProjection: "Reduce transport costs by 80%, reach 3x more customers" },
];

export const mockAgents: Agent[] = [
  { id: "a1", name: "Carlos Mendez", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=agent", region: "Antigua & Sacatepéquez", country: "Guatemala", recipientsServed: 23, joinDate: "2024-03-15", verified: true },
  { id: "a2", name: "Sarah Kimani", avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=sarah", region: "Nairobi & Kiambu", country: "Kenya", recipientsServed: 17, joinDate: "2024-06-01", verified: true },
];

export const mockMilestones: ImpactMilestone[] = [
  { id: "m1", assetRequestId: "ar3", recipientId: "r3", type: "photo", title: "Machine Arrived!", description: "The commercial blender has arrived at Maria's stall. She's already making her first batch of mango smoothies!", imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=smoothie", date: "2025-11-01", likes: 24 },
  { id: "m2", assetRequestId: "ar3", recipientId: "r3", type: "story", title: "First Customer", description: "Maria's first customer was a local school teacher who ordered 10 smoothies for her class. Maria is overjoyed!", date: "2025-11-08", likes: 18 },
  { id: "m3", assetRequestId: "ar3", recipientId: "r3", type: "milestone", title: "1 Month: Revenue Milestone", description: "Maria has earned $320 in her first month — already exceeding her monthly goal of $250. She's hired her sister part-time!", date: "2025-12-01", likes: 42 },
  { id: "m4", assetRequestId: "ar5", recipientId: "r5", type: "photo", title: "Blender Dispatched!", description: "The commercial blender is on its way to Manila! Estimated arrival in 5 days.", imageUrl: "https://api.dicebear.com/9.x/icons/svg?seed=package", date: "2025-12-10", likes: 12 },
  { id: "m5", assetRequestId: "ar1", recipientId: "r1", type: "receipt", title: "Vendor Receipt Uploaded", description: "Singer Nigeria Ltd has issued the invoice. Machine is ready for pickup once funded.", date: "2025-11-15", likes: 7 },
];

export const mockContributions: Contribution[] = [
  { id: "c1", assetRequestId: "ar1", sponsorId: "u1", amount: 100, message: "Keep shining, Amara! 🧵", date: "2025-11-12", anonymous: false },
  { id: "c2", assetRequestId: "ar1", sponsorId: "u1", amount: 50, date: "2025-11-14", anonymous: true },
  { id: "c3", assetRequestId: "ar3", sponsorId: "u1", amount: 320, message: "Go Maria! Can't wait to see your business grow! 🌟", date: "2025-10-08", anonymous: false },
  { id: "c4", assetRequestId: "ar4", sponsorId: "u1", amount: 75, message: "Every mile counts, Grace!", date: "2025-12-03", anonymous: false },
  { id: "c5", assetRequestId: "ar5", sponsorId: "u1", amount: 200, message: "Let's get this blender running! 🥤", date: "2025-09-20", anonymous: false },
];

export const mockVendorBreakdowns: Record<string, VendorBreakdown[]> = {
  ar1: [
    { item: "Singer Industrial Sewing Machine", cost: 450, notes: "Model HD-6800C, direct from manufacturer" },
    { item: "Shipping & Handling", cost: 80, notes: "Lagos local delivery" },
    { item: "Training Materials", cost: 30, notes: "Patterns, thread starter kit" },
    { item: "Maintenance Kit", cost: 20, notes: "Oil, spare needles, tools" },
  ],
  ar2: [
    { item: "ThinkPad T480 (Refurbished)", cost: 350, notes: "16GB RAM, 512GB SSD, 1yr warranty" },
    { item: "USB-C Hub & Accessories", cost: 40, notes: "Port expander, mouse, bag" },
    { item: "Internet Data Plan (6 months)", cost: 60, notes: "4G hotspot data for remote work" },
  ],
  ar3: [
    { item: "Commercial Blender", cost: 200, notes: "1.5HP motor, stainless steel" },
    { item: "Stand Mixer", cost: 80, notes: "Heavy-duty 5-quart mixer" },
    { item: "Local Delivery & Setup", cost: 40, notes: "Installation and training" },
  ],
  ar4: [
    { item: "Electric Cargo Bike", cost: 600, notes: "200kg capacity, 40km range" },
    { item: "Helmet & Safety Gear", cost: 60, notes: "Reflective vest, lock, lights" },
    { item: "Delivery Bags (2)", cost: 60, notes: "Insulated waterproof bags" },
  ],
  ar5: [
    { item: "1.5HP Commercial Blender", cost: 220, notes: "Stainless steel container" },
    { item: "Shipping (Manila)", cost: 40, notes: "Island shipping surcharge" },
    { item: "Starter Ingredients", cost: 30, notes: "First batch of fruits & cups" },
  ],
  ar6: [
    { item: "Dell Latitude (Refurbished)", cost: 300, notes: "8GB RAM, 256GB SSD" },
    { item: "Diagnostic Software License", cost: 50, notes: "1-year professional license" },
    { item: "Power Bank & Accessories", cost: 30, notes: "Portable charger, cables" },
  ],
  ar7: [
    { item: "Heavy-Duty Cargo Bicycle", cost: 400, notes: "Steel frame, 150kg capacity" },
    { item: "Custom Produce Baskets", cost: 70, notes: "Woven bamboo front & rear baskets" },
    { item: "Safety & Maintenance Kit", cost: 50, notes: "Helmet, pump, repair kit" },
  ],
};

export const categories = [
  { key: "sewing", label: "Sewing & Textiles", icon: "🧵" },
  { key: "tech", label: "Technology", icon: "💻" },
  { key: "cooking", label: "Cooking & Food", icon: "🍳" },
  { key: "agriculture", label: "Agriculture", icon: "🌱" },
  { key: "transport", label: "Transport", icon: "🚲" },
  { key: "health", label: "Health", icon: "🏥" },
  { key: "education", label: "Education", icon: "📚" },
  { key: "crafts", label: "Crafts", icon: "🎨" },
];

export const countries = ["Kenya", "India", "Guatemala", "Nigeria", "Philippines", "Colombia"];