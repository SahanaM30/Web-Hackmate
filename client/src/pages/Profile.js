import React, { useState, useEffect, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';

function Profile() {
  const { user, setUser } = useContext(AuthContext);
  const [form, setForm] = useState({
    name: '',
    bio: '',
    location: '',
    university: '',
    skills: [],
    interests: [],
    isLookingForTeam: false
  });
  const [skillInput, setSkillInput] = useState('');
  const [interestInput, setInterestInput] = useState('');

  useEffect(() => {
    if (user) {
      setForm({
        name: user.name || '',
        bio: user.bio || '',
        location: user.location || '',
        university: user.university || '',
        skills: user.skills || [],
        interests: user.interests || [],
        isLookingForTeam: user.isLookingForTeam || false
      });
    }
  }, [user]);

  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    setForm(f => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
  };

  const addSkill = (skill) => {
    if (skill && !form.skills.includes(skill)) {
      setForm(f => ({ ...f, skills: [...f.skills, skill] }));
    }
  };

  const removeSkill = (skill) => {
    setForm(f => ({ ...f, skills: f.skills.filter(s => s !== skill) }));
  };

  const addInterest = (interest) => {
    if (interest && !form.interests.includes(interest)) {
      setForm(f => ({ ...f, interests: [...f.interests, interest] }));
    }
  };

  const removeInterest = (interest) => {
    setForm(f => ({ ...f, interests: f.interests.filter(i => i !== interest) }));
  };

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const { data } = await api.put('/users/me', form);
      setUser(data);
      alert('Profile updated successfully!');
    } catch (err) {
      alert('Failed to update profile');
    }
  };

  // Popular skills and interests
  const popularSkills = ['React', 'Node.js', 'Python', 'MongoDB', 'JavaScript', 'TypeScript', 'C++', 'Java', 'Go', 'Rust', 'Flutter', 'Swift', 'Kotlin', 'Docker', 'Kubernetes', 'AWS', 'Google Cloud', 'Azure', 'Figma', 'Adobe XD', 'UI/UX', 'Machine Learning', 'Deep Learning', 'TensorFlow', 'PyTorch', 'Blockchain', 'Solidity', 'Web3.js'];
  
  const popularInterests = ['AI/ML', 'Web Development', 'Mobile Development', 'Blockchain', 'Healthcare', 'Fintech', 'Education', 'Gaming', 'IoT', 'Sustainability', 'Cybersecurity'];

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Profile Completeness Card */}
        <div className="bg-gradient-to-r from-orange-100 to-orange-50 rounded-lg p-6 mb-6 shadow">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Profile Completeness</h3>
              <p className="text-sm text-gray-600">Complete your profile to get better team matches</p>
            </div>
            <div className="text-3xl font-bold text-orange-600">
              {Math.round(((form.skills.length > 0 ? 1 : 0) + 
                          (form.bio ? 1 : 0) + 
                          (form.interests.length > 0 ? 1 : 0) + 
                          (form.location ? 1 : 0)) / 4 * 100)}%
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
            <div 
              className="bg-orange-500 h-2 rounded-full transition-all"
              style={{width: `${((form.skills.length > 0 ? 1 : 0) + (form.bio ? 1 : 0) + (form.interests.length > 0 ? 1 : 0) + (form.location ? 1 : 0)) / 4 * 100}%`}}
            ></div>
          </div>
        </div>

        {/* Edit Profile Form */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Edit Profile</h2>
          <p className="text-gray-600 mb-6">Update your profile information to help teammates find you</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Basic Information</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    name="location"
                    value={form.location}
                    onChange={handleChange}
                    placeholder="City, Country"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">University</label>
                <input
                  type="text"
                  name="university"
                  value={form.university}
                  onChange={handleChange}
                  placeholder="Your university"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Bio</label>
                <textarea
                  name="bio"
                  value={form.bio}
                  onChange={handleChange}
                  rows="3"
                  placeholder="An enthusiast software developer..."
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Skills Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Skills</h3>
              
              {/* Selected Skills */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Skills</label>
                <div className="flex flex-wrap gap-2 p-4 border border-gray-300 rounded-lg min-h-[60px] bg-gray-50">
                  {form.skills.length === 0 && (
                    <span className="text-gray-400 text-sm">Select skills below</span>
                  )}
                  {form.skills.map((skill, idx) => (
                    <span key={idx} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                      {skill}
                      <button
                        type="button"
                        onClick={() => removeSkill(skill)}
                        className="ml-2 text-blue-600 hover:text-blue-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Popular Skills */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Popular Skills (Click to add)</label>
                <div className="flex flex-wrap gap-2 p-4 border border-gray-200 rounded-lg bg-white max-h-48 overflow-y-auto">
                  {popularSkills.map((skill, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => addSkill(skill)}
                      disabled={form.skills.includes(skill)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                        form.skills.includes(skill)
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-white border border-blue-300 text-blue-700 hover:bg-blue-50'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Interests Section */}
            <div>
              <h3 className="text-lg font-semibold mb-4 text-gray-800">Hackathon Preferences</h3>
              
              {/* Selected Interests */}
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">Your Interests</label>
                <div className="flex flex-wrap gap-2 p-4 border border-gray-300 rounded-lg min-h-[60px] bg-gray-50">
                  {form.interests.length === 0 && (
                    <span className="text-gray-400 text-sm">Select interests below</span>
                  )}
                  {form.interests.map((interest, idx) => (
                    <span key={idx} className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                      {interest}
                      <button
                        type="button"
                        onClick={() => removeInterest(interest)}
                        className="ml-2 text-purple-600 hover:text-purple-800"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>

              {/* Popular Interests */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Hackathon Types (Click to add)</label>
                <div className="flex flex-wrap gap-2 p-4 border border-gray-200 rounded-lg bg-white">
                  {popularInterests.map((interest, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => addInterest(interest)}
                      disabled={form.interests.includes(interest)}
                      className={`px-3 py-1 rounded-full text-sm font-medium transition ${
                        form.interests.includes(interest)
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : 'bg-white border border-purple-300 text-purple-700 hover:bg-purple-50'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Looking for Team */}
            <div className="flex items-center p-4 bg-blue-50 rounded-lg">
              <input
                type="checkbox"
                name="isLookingForTeam"
                checked={form.isLookingForTeam}
                onChange={handleChange}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <label className="ml-3 text-sm font-medium text-gray-700">
                I'm actively looking for a team
              </label>
            </div>

            {/* Submit Button */}
            <div className="flex gap-4 pt-4">
              <button
                type="submit"
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition shadow-md"
              >
                Save Profile
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Profile;
