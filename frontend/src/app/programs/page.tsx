"use client";

import React, { useState, useMemo } from 'react';
import { Filter, X } from 'lucide-react';
import { Container } from '@/components/ui/layout/Container';
import { Navbar } from '@/components/ui/layout/Navbar';
import { Card } from '@/components/ui/display/Card';
import { Input } from '@/components/ui/form/Input';
import { Select } from '@/components/ui/form/Select';
import { Button } from '@/components/ui/form/Button';
import { Toast } from '@/components/ui/feedback/Toast';

// Mock course data
const COURSES = [
  {
    id: 1,
    title: 'Professional Project Management',
    description: 'Master the art of project management with industry-leading methodologies and best practices. Learn to lead teams and deliver successful outcomes.',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
    category: 'Business',
    rating: 4.8,
    reviews: 245,
    price: '$299',
    duration: '8 weeks',
    level: 'Intermediate',
  },
  {
    id: 2,
    title: 'Full Stack Web Development',
    description: 'Complete guide to building modern web applications. From frontend React to backend Node.js, databases, and deployment.',
    image: 'https://images.unsplash.com/photo-1461749280545-f640d753cae6?w=600&h=400&fit=crop',
    category: 'Development',
    rating: 4.9,
    reviews: 512,
    price: '$499',
    duration: '12 weeks',
    level: 'Beginner',
  },
  {
    id: 3,
    title: 'Data Science & Machine Learning',
    description: 'Unlock insights from data using Python, TensorFlow, and advanced statistical methods. Perfect for aspiring data scientists.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
    category: 'Data Science',
    rating: 4.7,
    reviews: 389,
    price: '$399',
    duration: '10 weeks',
    level: 'Advanced',
  },
  {
    id: 4,
    title: 'Digital Marketing Mastery',
    description: 'Comprehensive digital marketing course covering SEO, social media, content marketing, and analytics for business growth.',
    image: 'https://images.unsplash.com/photo-1432888498266-e78f480cf100?w=600&h=400&fit=crop',
    category: 'Marketing',
    rating: 4.6,
    reviews: 178,
    price: '$249',
    duration: '6 weeks',
    level: 'Beginner',
  },
  {
    id: 5,
    title: 'Cloud Solutions Architecture',
    description: 'Design and deploy scalable cloud infrastructure using AWS, Azure, and Google Cloud Platform. Prepare for cloud certification.',
    image: 'https://images.unsplash.com/photo-1544197423421-8a5c6a91f9e6?w=600&h=400&fit=crop',
    category: 'Cloud',
    rating: 4.8,
    reviews: 203,
    price: '$349',
    duration: '8 weeks',
    level: 'Advanced',
  },
  {
    id: 6,
    title: 'UX/UI Design Professional',
    description: 'Create intuitive and beautiful user experiences. Learn design thinking, prototyping, and user research methodologies.',
    image: 'https://images.unsplash.com/photo-1561070791-bc602fad2b63?w=600&h=400&fit=crop',
    category: 'Design',
    rating: 4.7,
    reviews: 298,
    price: '$279',
    duration: '9 weeks',
    level: 'Intermediate',
  },
  {
    id: 7,
    title: 'Cybersecurity Fundamentals',
    description: 'Protect digital assets with comprehensive cybersecurity training. Network security, ethical hacking, and risk management.',
    image: 'https://images.unsplash.com/photo-1510944002855-3d5c0c5c5c5c?w=600&h=400&fit=crop',
    category: 'Security',
    rating: 4.5,
    reviews: 156,
    price: '$329',
    duration: '7 weeks',
    level: 'Intermediate',
  },
  {
    id: 8,
    title: 'Product Management Certificate',
    description: 'Lead cross-functional teams to build successful products. Strategy, user research, and agile development practices.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4ea4f6?w=600&h=400&fit=crop',
    category: 'Business',
    rating: 4.6,
    reviews: 167,
    price: '$399',
    duration: '8 weeks',
    level: 'Advanced',
  },
  {
    id: 9,
    title: 'Mobile App Development',
    description: 'Build native and cross-platform mobile applications using React Native, Flutter, and Swift. Deploy to app stores.',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b5e6e2fc?w=600&h=400&fit=crop',
    category: 'Development',
    rating: 4.8,
    reviews: 342,
    price: '$349',
    duration: '10 weeks',
    level: 'Intermediate',
  },
  {
    id: 10,
    title: 'Business Analytics Professional',
    description: 'Transform data into actionable business insights. Master Excel, SQL, Tableau, and Power BI for decision-making.',
    image: 'https://images.unsplash.com/photo-1553877522-43269d4da4f6?w=600&h=400&fit=crop',
    category: 'Data Science',
    rating: 4.5,
    reviews: 198,
    price: '$299',
    duration: '6 weeks',
    level: 'Beginner',
  },
  {
    id: 11,
    title: 'Leadership & Team Management',
    description: 'Develop essential leadership skills to inspire teams, manage conflict, and drive organizational success.',
    image: 'https://images.unsplash.com/photo-1542744095-fcf47d88b9ee?w=600&h=400&fit=crop',
    category: 'Business',
    rating: 4.4,
    reviews: 145,
    price: '$199',
    duration: '4 weeks',
    level: 'Beginner',
  },
  {
    id: 12,
    title: 'Blockchain & Cryptocurrency',
    description: 'Understand blockchain technology, smart contracts, and cryptocurrency fundamentals for business applications.',
    image: 'https://images.unsplash.com/photo-1639762669042-d40a3a0f0a11?w=600&h=400&fit=crop',
    category: 'Technology',
    rating: 4.3,
    reviews: 134,
    price: '$249',
    duration: '5 weeks',
    level: 'Intermediate',
  },
];

type SortOption = 'newest' | 'popular' | 'price-low' | 'price-high' | 'rating';

export default function CourseCatalogPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [freeOnly, setFreeOnly] = useState(false);
  const [paidOnly, setPaidOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const categories = ['all', 'Business', 'Development', 'Data Science', 'Marketing', 'Cloud', 'Design', 'Security', 'Technology'];

  // Filter and sort courses
  const filteredCourses = useMemo(() => {
    let result = [...COURSES];

    // Search filter
    if (searchTerm) {
      result = result.filter(course =>
        course.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        course.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(course => course.category === selectedCategory);
    }

    // Price filter
    if (freeOnly && !paidOnly) {
      result = result.filter(course => course.price === 'Free' || course.price === '$0');
    } else if (paidOnly && !freeOnly) {
      result = result.filter(course => course.price !== 'Free' && course.price !== '$0');
    }

    // Sort
    result.sort((a, b) => {
      switch (sortBy) {
        case 'popular':
          return b.reviews - a.reviews;
        case 'rating':
          return b.rating - a.rating;
        case 'price-low':
          return parseFloat(a.price.replace('$', '')) - parseFloat(b.price.replace('$', ''));
        case 'price-high':
          return parseFloat(b.price.replace('$', '')) - parseFloat(a.price.replace('$', ''));
        case 'newest':
          return b.id - a.id;
        default:
          return 0;
      }
    });

    return result;
  }, [searchTerm, selectedCategory, freeOnly, paidOnly, sortBy]);

  const handleEnroll = (courseTitle: string) => {
    Toast.success('Enrollment Started', `You've enrolled in "${courseTitle}". Check your email for next steps.`);
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setSelectedCategory('all');
    setFreeOnly(false);
    setPaidOnly(false);
    setSortBy('popular');
  };

  return (
    <>
      <Navbar />
      
      <main className="min-h-screen bg-surface-subtle">
        <Container className="py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Course Catalog</h1>
            <p className="text-slate-500 mt-1">Discover professional certification programs to advance your career</p>
          </div>

          {/* Mobile Filter Toggle */}
          <div className="lg:hidden mb-4">
            <Button
              variant="secondary"
              onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
              className="w-full justify-center"
            >
              <Filter className="w-4 h-4 mr-2" />
              Filters & Sort
            </Button>
          </div>

          <div className="lg:grid lg:grid-cols-4 lg:gap-8">
            {/* Filters Sidebar */}
            <aside className={
              `lg:col-span-1 ${mobileFiltersOpen ? 'block' : 'hidden lg:block'}`
            }>
              <div className="bg-surface-elevated rounded-xl border border-slate-200 p-6 sticky top-24">
                {/* Mobile close button */}
                <div className="flex justify-between items-center mb-4 lg:hidden">
                  <h2 className="text-lg font-semibold text-slate-900">Filters</h2>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    className="p-1 text-slate-500 hover:text-slate-700"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Search */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Search</label>
                  <Input
                    type="text"
                    placeholder="Search courses..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full"
                  />
                </div>

                {/* Category Filter */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-slate-700 mb-2 block">Category</label>
                  <Select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                  >
                    {categories.map(cat => (
                      <option key={cat} value={cat}>
                        {cat === 'all' ? 'All Categories' : cat}
                      </option>
                    ))}
                  </Select>
                </div>

                {/* Price Filter */}
                <div className="mb-6">
                  <label className="text-sm font-medium text-slate-700 mb-3 block">Price</label>
                  <div className="space-y-3">
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={freeOnly}
                        onChange={(e) => setFreeOnly(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-slate-600">Free only</span>
                    </label>
                    <label className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={paidOnly}
                        onChange={(e) => setPaidOnly(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                      />
                      <span className="text-sm text-slate-600">Paid only</span>
                    </label>
                  </div>
                </div>

                {/* Clear All Button */}
                <Button
                  variant="ghost"
                  onClick={clearAllFilters}
                  className="w-full"
                >
                  Clear All Filters
                </Button>
              </div>
            </aside>

            {/* Results Area */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                <p className="text-slate-600">
                  Showing <span className="font-semibold text-slate-900">{filteredCourses.length}</span> of{' '}
                  <span className="font-semibold text-slate-900">{COURSES.length}</span> programs
                </p>
                
                <div className="flex items-center gap-2">
                  <label className="text-sm text-slate-600 whitespace-nowrap">Sort by:</label>
                  <Select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as SortOption)}
                    className="w-40"
                  >
                    <option value="popular">Most Popular</option>
                    <option value="newest">Newest</option>
                    <option value="rating">Top Rated</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </Select>
                </div>
              </div>

              {/* Course Grid */}
              {filteredCourses.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                  {filteredCourses.map((course) => (
                    <Card
                      key={course.id}
                      variant="course"
                      title={course.title}
                      description={course.description}
                      image={course.image}
                      badge={course.category}
                      rating={course.rating}
                      reviews={course.reviews}
                      price={course.price}
                      duration={course.duration}
                      onEnroll={() => handleEnroll(course.title)}
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 bg-surface-elevated rounded-xl border border-slate-200">
                  <p className="text-slate-500 mb-4">No courses found matching your criteria</p>
                  <Button variant="ghost" onClick={clearAllFilters}>
                    Clear filters and try again
                  </Button>
                </div>
              )}
            </div>
          </div>
        </Container>
      </main>
    </>
  );
}