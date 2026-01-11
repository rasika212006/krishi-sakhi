import React, { useState } from 'react';
import { Users, MessageSquare, ThumbsUp, Search, Plus } from 'lucide-react';
import { ForumPost } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

const MOCK_POSTS: ForumPost[] = [
    {
        id: '1',
        author: 'Ramesh Patel',
        avatar: 'bg-orange-100 text-orange-600',
        title: 'Best organic fertilizer for Rice?',
        content: 'I have been using chemical fertilizers but want to switch to organic. What are the best options for Sona Masoori rice in black soil?',
        tags: ['Organic', 'Rice', 'Fertilizer'],
        replies: 12,
        likes: 45,
        timestamp: '2 hours ago'
    },
    {
        id: '2',
        author: 'Sita Devi',
        avatar: 'bg-pink-100 text-pink-600',
        title: 'Yellowing of Coconut leaves',
        content: 'My coconut trees are showing yellow leaves at the bottom. Is this magnesium deficiency? Please suggest remedies.',
        tags: ['Coconut', 'Disease', 'Help'],
        replies: 8,
        likes: 23,
        timestamp: '5 hours ago'
    },
    {
        id: '3',
        author: 'Abdullah K',
        avatar: 'bg-blue-100 text-blue-600',
        title: 'Govt Subsidy for Drip Irrigation',
        content: 'Does anyone know the current status of PMKSY subsidy for drip irrigation in Kerala? I applied 2 months ago.',
        tags: ['Subsidy', 'Irrigation', 'Government'],
        replies: 24,
        likes: 89,
        timestamp: '1 day ago'
    }
];

const Community: React.FC = () => {
    const { t } = useLanguage();
    const [posts, setPosts] = useState<ForumPost[]>(MOCK_POSTS);
    const [search, setSearch] = useState('');

    const filteredPosts = posts.filter(post => 
        post.title.toLowerCase().includes(search.toLowerCase()) || 
        post.content.toLowerCase().includes(search.toLowerCase()) ||
        post.tags.some(tag => tag.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="p-4 md:p-8 animate-fade-in max-w-5xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
                        <Users className="text-purple-600" /> {t.community_title}
                    </h1>
                    <p className="text-gray-500 mt-1">{t.community_subtitle}</p>
                </div>
                <div className="flex gap-2 w-full md:w-auto">
                    <div className="relative flex-1 md:w-64">
                        <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                        <input 
                            type="text" 
                            placeholder={t.search_discussions} 
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 border rounded-full bg-white focus:ring-2 focus:ring-purple-500 outline-none"
                        />
                    </div>
                    <button className="bg-purple-600 text-white px-4 py-2 rounded-full font-medium hover:bg-purple-700 flex items-center gap-2 whitespace-nowrap">
                        <Plus size={18} /> {t.new_post}
                    </button>
                </div>
            </div>

            <div className="space-y-4">
                {filteredPosts.map(post => (
                    <div key={post.id} className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex justify-between items-start mb-3">
                            <div className="flex items-center gap-3">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${post.avatar}`}>
                                    {post.author[0]}
                                </div>
                                <div>
                                    <h3 className="font-bold text-gray-900 text-lg">{post.title}</h3>
                                    <p className="text-xs text-gray-500">{t.posted_by} {post.author} • {post.timestamp}</p>
                                </div>
                            </div>
                            <div className="flex gap-2">
                                {post.tags.map(tag => (
                                    <span key={tag} className="bg-gray-100 text-gray-600 px-2 py-1 rounded-md text-xs font-medium">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                        
                        <p className="text-gray-700 mb-4 line-clamp-2">{post.content}</p>
                        
                        <div className="flex items-center gap-6 text-gray-500 text-sm border-t pt-3 border-gray-50">
                            <button className="flex items-center gap-2 hover:text-purple-600 transition-colors">
                                <ThumbsUp size={16} /> {post.likes} {t.likes}
                            </button>
                            <button className="flex items-center gap-2 hover:text-purple-600 transition-colors">
                                <MessageSquare size={16} /> {post.replies} {t.replies}
                            </button>
                            <span className="ml-auto text-purple-600 font-bold text-xs hover:underline">{t.view_discussion}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Community;