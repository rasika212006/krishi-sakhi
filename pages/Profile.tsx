import React, { useState, useEffect } from 'react';
import { 
    User, MapPin, Phone, Mail, Award, Tractor, Save, Edit2, 
    Droplets, Layers, Sprout, ShieldCheck, Banknote, Briefcase,
    Camera, Globe, Trophy, Plus, X, CheckCircle
} from 'lucide-react';
import { UserProfile } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const INITIAL_PROFILE: UserProfile = {
    name: 'Shardul Kolekar',
    location: 'Kottayam, Kerala',
    phone: '+91 98765 43210',
    email: 'shardul.k@example.com',
    experienceYears: '15',
    totalLandArea: '4.5',
    landUnit: 'Acres',
    soilType: 'Red Loam',
    irrigationMethods: ['Canal', 'Rainfed'],
    machinery: ['Tractor'],
    livestock: ['Cows (2)', 'Hens'],
    cropsHistory: ['Rice', 'Coconut', 'Pepper'],
    organicCertified: false,
    kccCardHolder: true,
    preferredLanguage: 'English'
};

const Profile: React.FC = () => {
    const { t } = useLanguage();
    const [isEditing, setIsEditing] = useState(false);
    const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
    const [tempProfile, setTempProfile] = useState<UserProfile>(INITIAL_PROFILE);
    const [points, setPoints] = useState(1250);
    const [showToast, setShowToast] = useState(false);
    const [newCropTag, setNewCropTag] = useState('');

    useEffect(() => {
        const savedProfile = localStorage.getItem('krishi_user_profile');
        const savedPoints = localStorage.getItem('krishi_points');
        
        if (savedProfile) {
            const parsed = JSON.parse(savedProfile);
            setProfile({ ...INITIAL_PROFILE, ...parsed });
            setTempProfile({ ...INITIAL_PROFILE, ...parsed });
        }
        if (savedPoints) {
            setPoints(parseInt(savedPoints));
        }
    }, []);

    const handleSave = () => {
        setProfile(tempProfile);
        localStorage.setItem('krishi_user_profile', JSON.stringify(tempProfile));
        setIsEditing(false);
        setShowToast(true);
        setTimeout(() => setShowToast(false), 3000);
    };

    const handleCancel = () => {
        setTempProfile(profile);
        setIsEditing(false);
    };

    const toggleArrayItem = (field: keyof UserProfile, value: string) => {
        const currentList = tempProfile[field] as string[];
        const updatedList = currentList.includes(value) 
            ? currentList.filter(item => item !== value)
            : [...currentList, value];
        setTempProfile({ ...tempProfile, [field]: updatedList });
    };

    const addCropTag = () => {
        if (newCropTag.trim() && !tempProfile.cropsHistory.includes(newCropTag.trim())) {
            setTempProfile({
                ...tempProfile,
                cropsHistory: [...tempProfile.cropsHistory, newCropTag.trim()]
            });
            setNewCropTag('');
        }
    };

    const removeCropTag = (tag: string) => {
        setTempProfile({
            ...tempProfile,
            cropsHistory: tempProfile.cropsHistory.filter(t => t !== tag)
        });
    };

    // Calculate Profile Strength
    const calculateStrength = () => {
        const fields = Object.values(profile);
        const filled = fields.filter(f => {
            if (Array.isArray(f)) return f.length > 0;
            if (typeof f === 'boolean') return true;
            return f !== '' && f !== null;
        });
        return Math.round((filled.length / fields.length) * 100);
    };

    const strength = calculateStrength();

    return (
        <div className="p-4 md:p-8 animate-fade-in max-w-6xl mx-auto space-y-6 relative">
            
            {/* Toast Notification */}
            {showToast && (
                <div className="fixed top-4 right-4 z-50 bg-green-600 text-white px-6 py-3 rounded-lg shadow-xl flex items-center gap-3 animate-fade-in-up">
                    <CheckCircle size={20} />
                    <span className="font-bold">Profile Updated Successfully!</span>
                </div>
            )}

            {/* Header / Identity Card */}
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 relative group">
                <div className="h-40 bg-gradient-to-r from-green-700 to-emerald-600 relative overflow-hidden">
                    <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                    <div className="absolute top-4 right-4 bg-black/20 text-white px-3 py-1 rounded-full text-xs backdrop-blur-sm font-medium">
                        {t.member_since} 2024
                    </div>
                </div>
                
                <div className="px-8 pb-8">
                    <div className="relative -top-16 mb-[-40px] flex flex-col md:flex-row items-center md:items-end gap-6">
                        <div className="relative">
                            <div className="w-32 h-32 rounded-full bg-white p-1.5 shadow-lg shrink-0 z-10 relative">
                                <div className="w-full h-full rounded-full bg-gray-100 flex items-center justify-center text-gray-500 text-3xl font-bold overflow-hidden border-4 border-white">
                                    <User size={48} className="text-gray-300" />
                                </div>
                            </div>
                            {isEditing && (
                                <button className="absolute bottom-2 right-2 bg-green-600 text-white p-2 rounded-full shadow-md hover:bg-green-700 transition-colors z-20">
                                    <Camera size={16} />
                                </button>
                            )}
                        </div>
                        
                        <div className="text-center md:text-left mb-4 md:mb-2 flex-1 pt-12 md:pt-0">
                            <div className="flex flex-col md:flex-row md:items-center gap-2">
                                {isEditing ? (
                                    <input 
                                        type="text" 
                                        value={tempProfile.name}
                                        onChange={(e) => setTempProfile({...tempProfile, name: e.target.value})}
                                        className="text-3xl font-bold text-gray-900 border-b-2 border-green-100 focus:border-green-500 outline-none bg-transparent w-full md:w-auto px-1"
                                    />
                                ) : (
                                    <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
                                )}
                                <div className="hidden md:flex items-center gap-1 bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded-full text-xs font-bold border border-yellow-200">
                                    <Trophy size={12} /> {t.level} 5 Farmer
                                </div>
                            </div>
                            
                            <p className="text-gray-500 flex items-center justify-center md:justify-start gap-1 text-sm mt-1">
                                <MapPin size={14} /> 
                                {isEditing ? (
                                    <input 
                                        type="text" 
                                        value={tempProfile.location}
                                        onChange={(e) => setTempProfile({...tempProfile, location: e.target.value})}
                                        className="border-b border-gray-300 focus:border-green-500 outline-none bg-transparent text-gray-600"
                                    />
                                ) : profile.location}
                            </p>
                        </div>

                        <div className="md:ml-auto mb-6 md:mb-4 flex flex-col items-end gap-3">
                             <div className="flex items-center gap-4">
                                 <div className="text-right hidden md:block">
                                     <p className="text-xs text-gray-400 uppercase font-bold tracking-wider">{t.reputation}</p>
                                     <p className="text-xl font-bold text-green-600">{points} pts</p>
                                 </div>
                                 {isEditing ? (
                                     <div className="flex gap-2">
                                         <button onClick={handleCancel} className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                                             {t.cancel}
                                         </button>
                                         <button onClick={handleSave} className="bg-green-600 text-white px-6 py-2 rounded-lg font-medium hover:bg-green-700 shadow-md flex items-center gap-2 transition-colors">
                                             <Save size={18} /> {t.save}
                                         </button>
                                     </div>
                                 ) : (
                                     <button onClick={() => setIsEditing(true)} className="bg-green-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-green-700 shadow-sm flex items-center gap-2 transition-colors hover:shadow-md">
                                         <Edit2 size={16} /> {t.edit_profile}
                                     </button>
                                 )}
                             </div>
                        </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mt-8 border-t border-gray-50 pt-6">
                        <div className="flex justify-between items-end mb-2">
                            <div>
                                <h3 className="text-sm font-bold text-gray-700">{t.profile_completion}</h3>
                                <p className="text-xs text-gray-400">Complete your profile to get better AI recommendations</p>
                            </div>
                            <span className="text-sm font-bold text-green-600">{strength}%</span>
                        </div>
                        <div className="w-full bg-gray-100 rounded-full h-2">
                            <div className="bg-green-500 h-2 rounded-full transition-all duration-1000" style={{ width: `${strength}%` }}></div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* LEFT COLUMN */}
                <div className="lg:col-span-2 space-y-6">
                    {/* 1. Farm Details */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
                            <Layers className="text-amber-600" />
                            <h2 className="text-lg font-bold text-gray-900">{t.farm_details}</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t.total_area}</label>
                                <div className="flex gap-2">
                                    {isEditing ? (
                                        <>
                                            <input 
                                                type="number" 
                                                value={tempProfile.totalLandArea}
                                                onChange={(e) => setTempProfile({...tempProfile, totalLandArea: e.target.value})}
                                                className="flex-1 border border-gray-200 bg-gray-50 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500"
                                            />
                                            <select 
                                                value={tempProfile.landUnit}
                                                onChange={(e) => setTempProfile({...tempProfile, landUnit: e.target.value as any})}
                                                className="border border-gray-200 bg-gray-50 rounded-lg px-3 py-2 outline-none"
                                            >
                                                <option>Acres</option>
                                                <option>Hectares</option>
                                                <option>Guntha</option>
                                            </select>
                                        </>
                                    ) : (
                                        <span className="text-lg font-medium text-gray-800">{profile.totalLandArea} {profile.landUnit}</span>
                                    )}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t.soil_type}</label>
                                {isEditing ? (
                                    <select 
                                        value={tempProfile.soilType}
                                        onChange={(e) => setTempProfile({...tempProfile, soilType: e.target.value})}
                                        className="w-full border border-gray-200 bg-gray-50 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-green-500"
                                    >
                                        <option>Red Loam</option>
                                        <option>Black Cotton</option>
                                        <option>Alluvial</option>
                                        <option>Laterite</option>
                                        <option>Clay</option>
                                        <option>Sandy</option>
                                    </select>
                                ) : (
                                    <div className="flex items-center gap-2">
                                        <div className="w-3 h-3 rounded-full bg-amber-700"></div>
                                        <span className="text-lg font-medium text-gray-800">{profile.soilType}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* 2. Assets & Machinery */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
                            <Tractor className="text-orange-600" />
                            <h2 className="text-lg font-bold text-gray-900">{t.farm_assets}</h2>
                        </div>

                        <div className="space-y-6">
                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">{t.machinery_owned}</label>
                                <div className="flex flex-wrap gap-2">
                                    {['Tractor', 'Power Tiller', 'Harvester', 'Thresher', 'Pump Set', 'Sprayer', 'Drone'].map(item => {
                                        const isSelected = (isEditing ? tempProfile : profile).machinery.includes(item);
                                        return (
                                            <button
                                                key={item}
                                                disabled={!isEditing}
                                                onClick={() => toggleArrayItem('machinery', item)}
                                                className={`px-3 py-2 rounded-lg text-sm border transition-all flex items-center gap-2 ${
                                                    isSelected 
                                                    ? 'bg-orange-50 border-orange-200 text-orange-700 font-bold shadow-sm' 
                                                    : 'bg-white border-gray-200 text-gray-500'
                                                }`}
                                            >
                                                {isSelected && <CheckCircle size={14} />}
                                                {item}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{t.livestock}</label>
                                {isEditing ? (
                                    <textarea 
                                        value={tempProfile.livestock.join(', ')}
                                        onChange={(e) => setTempProfile({...tempProfile, livestock: e.target.value.split(',').map(s => s.trim())})}
                                        className="w-full border border-gray-200 bg-gray-50 rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-orange-500 text-sm h-20"
                                        placeholder="e.g. 2 Cows, 10 Hens"
                                    />
                                ) : (
                                    <div className="flex gap-2 flex-wrap">
                                        {profile.livestock.map((item, idx) => (
                                            <span key={idx} className="bg-gray-100 border border-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm">
                                                {item}
                                            </span>
                                        ))}
                                        {profile.livestock.length === 0 && <span className="text-gray-400 text-sm italic">No livestock added</span>}
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* 3. Primary Crops History */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <div className="flex items-center gap-2 mb-6 border-b border-gray-100 pb-3">
                            <Sprout className="text-green-600" />
                            <h2 className="text-lg font-bold text-gray-900">{t.primary_crops_history}</h2>
                        </div>
                        
                        <p className="text-sm text-gray-500 mb-4">Crops you regularly cultivate. This helps AI provide better rotation advice.</p>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                            {(isEditing ? tempProfile : profile).cropsHistory.map((crop, idx) => (
                                <div key={idx} className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg text-sm font-medium border border-green-100 flex items-center gap-2">
                                    {crop}
                                    {isEditing && (
                                        <button onClick={() => removeCropTag(crop)} className="text-green-500 hover:text-green-800">
                                            <X size={14} />
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>

                        {isEditing && (
                            <div className="flex gap-2">
                                <input 
                                    type="text" 
                                    value={newCropTag}
                                    onChange={(e) => setNewCropTag(e.target.value)}
                                    onKeyDown={(e) => e.key === 'Enter' && addCropTag()}
                                    placeholder={t.add_crop_history}
                                    className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-green-500"
                                />
                                <button onClick={addCropTag} className="bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-2 rounded-lg">
                                    <Plus size={20} />
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* RIGHT COLUMN */}
                <div className="space-y-6">
                     {/* Contact Info Widget */}
                     <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                         <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-4">{t.contact_personal}</h3>
                         
                         <div className="space-y-4">
                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Phone className="text-green-600 shrink-0" size={18} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-gray-500">Phone</p>
                                    {isEditing ? (
                                        <input 
                                            type="text" 
                                            value={tempProfile.phone}
                                            onChange={(e) => setTempProfile({...tempProfile, phone: e.target.value})}
                                            className="w-full bg-transparent border-b border-gray-300 focus:border-green-500 outline-none text-sm font-medium"
                                        />
                                    ) : <p className="text-sm font-medium text-gray-900 truncate">{profile.phone}</p>}
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Mail className="text-green-600 shrink-0" size={18} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-gray-500">Email</p>
                                    {isEditing ? (
                                        <input 
                                            type="text" 
                                            value={tempProfile.email}
                                            onChange={(e) => setTempProfile({...tempProfile, email: e.target.value})}
                                            className="w-full bg-transparent border-b border-gray-300 focus:border-green-500 outline-none text-sm font-medium"
                                        />
                                    ) : <p className="text-sm font-medium text-gray-900 truncate">{profile.email}</p>}
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Briefcase className="text-green-600 shrink-0" size={18} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-gray-500">{t.experience}</p>
                                    <div className="flex items-center gap-1">
                                        {isEditing ? (
                                            <input 
                                                type="number" 
                                                value={tempProfile.experienceYears}
                                                onChange={(e) => setTempProfile({...tempProfile, experienceYears: e.target.value})}
                                                className="w-12 bg-transparent border-b border-gray-300 focus:border-green-500 outline-none text-sm font-medium"
                                            />
                                        ) : <span className="text-sm font-medium text-gray-900">{profile.experienceYears}</span>}
                                        <span className="text-xs text-gray-600">{t.years}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                                <Globe className="text-green-600 shrink-0" size={18} />
                                <div className="flex-1 min-w-0">
                                    <p className="text-xs text-gray-500">{t.language}</p>
                                    {isEditing ? (
                                        <select 
                                            value={tempProfile.preferredLanguage}
                                            onChange={(e) => setTempProfile({...tempProfile, preferredLanguage: e.target.value})}
                                            className="w-full bg-transparent text-sm font-medium outline-none"
                                        >
                                            <option>English</option>
                                            <option>Hindi</option>
                                            <option>Malayalam</option>
                                            <option>Marathi</option>
                                            <option>Tamil</option>
                                        </select>
                                    ) : <p className="text-sm font-medium text-gray-900">{profile.preferredLanguage}</p>}
                                </div>
                            </div>
                         </div>
                     </div>

                    {/* Irrigation Widget */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
                            <Droplets className="text-blue-500" />
                            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">{t.irrigation_sources}</h2>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {['Canal', 'Well', 'Borewell', 'Rainfed', 'Drip Irrigation', 'Sprinkler'].map(method => {
                                const isSelected = (isEditing ? tempProfile : profile).irrigationMethods.includes(method);
                                return (
                                    <button
                                        key={method}
                                        disabled={!isEditing}
                                        onClick={() => toggleArrayItem('irrigationMethods', method)}
                                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                                            isSelected 
                                            ? 'bg-blue-100 text-blue-700 border border-blue-200' 
                                            : 'bg-white text-gray-400 border border-gray-100'
                                        } ${isEditing ? 'cursor-pointer hover:bg-blue-50' : 'cursor-default'}`}
                                    >
                                        {method}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Certifications Widget */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                        <div className="flex items-center gap-2 mb-4 border-b border-gray-100 pb-3">
                            <Award className="text-purple-600" />
                            <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">{t.compliance}</h2>
                        </div>

                        <div className="space-y-3">
                            <label className={`flex items-center gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                                (isEditing ? tempProfile.organicCertified : profile.organicCertified) ? 'bg-green-50 border-green-200' : 'bg-gray-50 border-gray-100'
                            }`}>
                                <input 
                                    type="checkbox" 
                                    disabled={!isEditing}
                                    checked={isEditing ? tempProfile.organicCertified : profile.organicCertified}
                                    onChange={(e) => setTempProfile({...tempProfile, organicCertified: e.target.checked})}
                                    className="w-4 h-4 text-green-600 rounded focus:ring-green-500"
                                />
                                <div className="flex-1">
                                    <span className="text-sm font-bold text-gray-800 block">{t.organic_certified}</span>
                                    <span className="text-xs text-gray-500">NPOP / PGS Certificate</span>
                                </div>
                                {(isEditing ? tempProfile.organicCertified : profile.organicCertified) && <ShieldCheck size={18} className="text-green-600" />}
                            </label>

                            <label className={`flex items-center gap-3 p-3 rounded-lg border transition-colors cursor-pointer ${
                                (isEditing ? tempProfile.kccCardHolder : profile.kccCardHolder) ? 'bg-blue-50 border-blue-200' : 'bg-gray-50 border-gray-100'
                            }`}>
                                <input 
                                    type="checkbox" 
                                    disabled={!isEditing}
                                    checked={isEditing ? tempProfile.kccCardHolder : profile.kccCardHolder}
                                    onChange={(e) => setTempProfile({...tempProfile, kccCardHolder: e.target.checked})}
                                    className="w-4 h-4 text-blue-600 rounded focus:ring-blue-500"
                                />
                                <div className="flex-1">
                                    <span className="text-sm font-bold text-gray-800 block">{t.kcc_holder}</span>
                                    <span className="text-xs text-gray-500">Active Kisan Credit Card</span>
                                </div>
                                {(isEditing ? tempProfile.kccCardHolder : profile.kccCardHolder) && <Banknote size={18} className="text-blue-600" />}
                            </label>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default Profile;