import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const OfficeLocations = () => {
  const [selectedOffice, setSelectedOffice] = useState('manhattan');

  const offices = [
    {
      id: 'manhattan',
      name: 'Manhattan Headquarters',
      address: '432 Park Avenue, Suite 2800',
      city: 'New York, NY 10016',
      phone: '+1 (555) 123-4567',
      email: 'manhattan@meridiancapital.com',
      hours: 'Mon-Fri: 8:00 AM - 6:00 PM EST',
      lat: '40.7589',
      lng: '-73.9851',
      features: ['Private Client Suites', 'Conference Facilities', 'Secure Document Review', 'Valet Parking'],
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&h=600&fit=crop'
    },
    {
      id: 'westchester',
      name: 'Westchester Office',
      address: '1133 Westchester Avenue, Suite 100',
      city: 'White Plains, NY 10604',
      phone: '+1 (555) 234-5678',
      email: 'westchester@meridiancapital.com',
      hours: 'Mon-Fri: 9:00 AM - 5:00 PM EST',
      lat: '41.0348',
      lng: '-73.7629',
      features: ['Client Meeting Rooms', 'Complimentary Parking', 'Accessible Entrance', 'Coffee Service'],
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop'
    },
    {
      id: 'stamford',
      name: 'Stamford Branch',
      address: '200 Elm Street, Suite 1500',
      city: 'Stamford, CT 06902',
      phone: '+1 (555) 345-6789',
      email: 'stamford@meridiancapital.com',
      hours: 'Mon-Fri: 8:30 AM - 5:30 PM EST',
      lat: '41.0534',
      lng: '-73.5387',
      features: ['Executive Boardroom', 'Technology Center', 'Client Lounge', 'Metro-North Access'],
      image: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&h=600&fit=crop'
    }
  ];

  const selectedOfficeData = offices?.find(office => office?.id === selectedOffice);

  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-display font-semibold text-foreground mb-2">
          Visit Our Offices
        </h3>
        <p className="text-muted-foreground">
          Schedule an in-person consultation at one of our convenient locations
        </p>
      </div>
      {/* Office Selection */}
      <div className="flex flex-wrap gap-2">
        {offices?.map((office) => (
          <Button
            key={office?.id}
            variant={selectedOffice === office?.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => setSelectedOffice(office?.id)}
          >
            {office?.name?.split(' ')?.[0]}
          </Button>
        ))}
      </div>
      {/* Selected Office Details */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Office Information */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl p-6 brand-shadow-subtle">
            <div className="flex items-start space-x-4 mb-4">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <Icon name="MapPin" size={24} className="text-primary" />
              </div>
              <div>
                <h4 className="font-semibold text-foreground text-lg">
                  {selectedOfficeData?.name}
                </h4>
                <div className="text-sm text-muted-foreground space-y-1 mt-2">
                  <p>{selectedOfficeData?.address}</p>
                  <p>{selectedOfficeData?.city}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Icon name="Phone" size={18} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">
                  {selectedOfficeData?.phone}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Mail" size={18} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">
                  {selectedOfficeData?.email}
                </span>
              </div>
              <div className="flex items-center space-x-3">
                <Icon name="Clock" size={18} className="text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">
                  {selectedOfficeData?.hours}
                </span>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-border">
              <h5 className="font-medium text-foreground mb-3">Office Features</h5>
              <div className="grid grid-cols-2 gap-2">
                {selectedOfficeData?.features?.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <Icon name="Check" size={14} className="text-success" />
                    <span className="text-xs text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 flex space-x-3">
              <Button
                variant="default"
                size="sm"
                iconName="Navigation"
                iconPosition="left"
                onClick={() => window.open(`https://maps.google.com?q=${selectedOfficeData?.lat},${selectedOfficeData?.lng}`, '_blank')}
              >
                Get Directions
              </Button>
              <Button
                variant="outline"
                size="sm"
                iconName="Phone"
                iconPosition="left"
                onClick={() => window.open(`tel:${selectedOfficeData?.phone}`, '_self')}
              >
                Call Office
              </Button>
            </div>
          </div>

          {/* Office Image */}
          <div className="bg-card rounded-xl overflow-hidden brand-shadow-subtle">
            <div className="aspect-video relative">
              <img
                src={selectedOfficeData?.image}
                alt={`${selectedOfficeData?.name} office interior`}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute bottom-4 left-4 text-white">
                <p className="text-sm font-medium">Professional Meeting Environment</p>
                <p className="text-xs opacity-90">Secure & Confidential Consultations</p>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Map */}
        <div className="bg-card rounded-xl overflow-hidden brand-shadow-subtle">
          <div className="p-4 border-b border-border">
            <div className="flex items-center space-x-2">
              <Icon name="Map" size={20} className="text-primary" />
              <h4 className="font-medium text-foreground">Location Map</h4>
            </div>
          </div>
          <div className="aspect-square lg:aspect-auto lg:h-96">
            <iframe
              width="100%"
              height="100%"
              loading="lazy"
              title={selectedOfficeData?.name}
              referrerPolicy="no-referrer-when-downgrade"
              src={`https://www.google.com/maps?q=${selectedOfficeData?.lat},${selectedOfficeData?.lng}&z=15&output=embed`}
              className="border-0"
            />
          </div>
        </div>
      </div>
      {/* Transportation & Parking */}
      <div className="bg-surface rounded-xl p-6">
        <h4 className="font-semibold text-foreground mb-4 flex items-center space-x-2">
          <Icon name="Car" size={20} className="text-primary" />
          <span>Transportation & Parking</span>
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
          <div>
            <h5 className="font-medium text-foreground mb-2">Public Transit</h5>
            <ul className="text-muted-foreground space-y-1">
              <li>• Grand Central - 5 min walk</li>
              <li>• Multiple subway lines</li>
              <li>• Metro-North accessible</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium text-foreground mb-2">Parking</h5>
            <ul className="text-muted-foreground space-y-1">
              <li>• Valet service available</li>
              <li>• Nearby parking garages</li>
              <li>• Validation provided</li>
            </ul>
          </div>
          <div>
            <h5 className="font-medium text-foreground mb-2">Accessibility</h5>
            <ul className="text-muted-foreground space-y-1">
              <li>• ADA compliant entrance</li>
              <li>• Elevator access</li>
              <li>• Accessible restrooms</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OfficeLocations;