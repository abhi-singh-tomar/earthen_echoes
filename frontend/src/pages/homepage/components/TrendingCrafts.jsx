import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const TrendingCrafts = () => {
  const [hoveredCard, setHoveredCard] = useState(null);

  const trendingCrafts = [
    {
      id: 1,
      name: "Blue Pottery Vases",
      image: "https://images.pexels.com/photos/1094767/pexels-photo-1094767.jpeg",
      price: "$45 - $120",
      region: "Jaipur, Rajasthan",
      technique: "Hand-thrown and glazed",
      cultural_significance: `Blue pottery is a traditional craft of Jaipur that uses a unique glazing technique.\nThis art form was brought to India by Turko-Persian potters and has been\npreserved for over 400 years.`,
      trending_reason: "Perfect for monsoon home decor",
      artisan_count: 12,
      rating: 4.8,
      reviews: 156
    },
    {
      id: 2,
      name: "Handwoven Silk Scarves",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96",
      price: "$35 - $85",
      region: "Varanasi, Uttar Pradesh",
      technique: "Traditional pit loom weaving",
      cultural_significance: `Varanasi silk weaving dates back to the Mughal era.\nEach scarf takes 15-20 days to complete and represents\ncenturies of textile mastery.`,
      trending_reason: "Sustainable fashion choice",
      artisan_count: 8,
      rating: 4.9,
      reviews: 203
    },
    {
      id: 3,
      name: "Brass Temple Bells",
      image: "https://images.pixabay.com/photo/2016/11/29/12/30/blacksmith-1869302_1280.jpg",
      price: "$25 - $65",
      region: "Moradabad, Uttar Pradesh",
      technique: "Lost-wax casting method",
      cultural_significance: `Temple bells have been crafted using ancient metallurgy techniques.\nThe sound frequency is designed to create positive vibrations\nand enhance meditation practices.`,
      trending_reason: "Spiritual home accessories",
      artisan_count: 15,
      rating: 4.7,
      reviews: 89
    },
    {
      id: 4,
      name: "Madhubani Paintings",
      image: "https://images.pexels.com/photos/1183992/pexels-photo-1183992.jpeg",
      price: "$30 - $150",
      region: "Mithila, Bihar",
      technique: "Natural pigments on handmade paper",
      cultural_significance: `Madhubani art originated as wall paintings in rural Bihar.\nWomen traditionally painted these during festivals and ceremonies,\nusing natural dyes and depicting mythological themes.`,
      trending_reason: "Authentic wall art collection",
      artisan_count: 20,
      rating: 4.6,
      reviews: 134
    },
    {
      id: 5,
      name: "Wooden Carved Boxes",
      image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7",
      price: "$40 - $95",
      region: "Saharanpur, Uttar Pradesh",
      technique: "Hand-carved with traditional tools",
      cultural_significance: `Saharanpur wood carving is a 400-year-old craft.\nArtisans use locally sourced mango wood and create intricate\nfloral and geometric patterns without any machinery.`,
      trending_reason: "Eco-friendly storage solutions",
      artisan_count: 10,
      rating: 4.8,
      reviews: 167
    },
    {
      id: 6,
      name: "Terracotta Garden Planters",
      image: "https://images.pixabay.com/photo/2017/08/01/11/48/pottery-2564975_1280.jpg",
      price: "$20 - $55",
      region: "Khurja, Uttar Pradesh",
      technique: "Wheel-thrown and sun-dried",
      cultural_significance: `Khurja pottery has been practiced for over 600 years.\nThe clay's unique mineral composition creates naturally\nbreathable planters perfect for plant growth.`,
      trending_reason: "Urban gardening trend",
      artisan_count: 18,
      rating: 4.5,
      reviews: 92
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Icon name="TrendingUp" size={32} className="text-primary" />
            <h2 className="text-4xl lg:text-5xl font-heading font-bold text-foreground">
              Trending Crafts
            </h2>
          </div>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover the most sought-after handcrafted pieces, each carrying the soul of its maker and the wisdom of generations
          </p>
        </div>

        {/* Crafts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {trendingCrafts.map((craft) => (
            <div
              key={craft.id}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-soft hover:shadow-warm transition-all duration-500 transform hover:-translate-y-2 card-handcrafted"
              onMouseEnter={() => setHoveredCard(craft.id)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {/* Image Container */}
              <div className="relative h-64 overflow-hidden">
                <Image
                  src={craft.image}
                  alt={craft.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                
                {/* Trending Badge */}
                <div className="absolute top-4 left-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Icon name="Flame" size={14} />
                  <span>Trending</span>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1">
                  <Icon name="Star" size={14} className="text-yellow-500 fill-current" />
                  <span className="text-foreground">{craft.rating}</span>
                </div>

                {/* Cultural Context Overlay */}
                <div className={`cultural-overlay ${hoveredCard === craft.id ? 'active' : ''}`}>
                  <div className="space-y-3">
                    <h4 className="font-heading text-lg font-semibold">Cultural Heritage</h4>
                    <p className="text-sm leading-relaxed whitespace-pre-line">
                      {craft.cultural_significance}
                    </p>
                    <div className="flex items-center justify-center space-x-4 text-xs">
                      <div className="flex items-center space-x-1">
                        <Icon name="MapPin" size={12} />
                        <span>{craft.region}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Icon name="Users" size={12} />
                        <span>{craft.artisan_count} artisans</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div>
                  <h3 className="text-xl font-heading font-semibold text-foreground mb-2">
                    {craft.name}
                  </h3>
                  <p className="text-primary font-semibold text-lg">{craft.price}</p>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="MapPin" size={16} />
                    <span>{craft.region}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="Hammer" size={16} />
                    <span>{craft.technique}</span>
                  </div>
                  
                  <div className="flex items-center space-x-2 text-sm text-accent">
                    <Icon name="TrendingUp" size={16} />
                    <span>{craft.trending_reason}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <Icon name="Star" size={14} className="text-yellow-500" />
                      <span>{craft.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Icon name="MessageCircle" size={14} />
                      <span>{craft.reviews}</span>
                    </div>
                  </div>
                  
                  <Link to="/product-discovery">
                    <Button variant="ghost" className="text-primary hover:text-primary-foreground hover:bg-primary">
                      <Icon name="ArrowRight" size={16} />
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link to="/product-discovery">
            <Button variant="outline" className="px-8 py-3">
              <Icon name="Grid" size={20} />
              <span className="ml-2">Explore All Crafts</span>
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TrendingCrafts;