import React, { useState, useEffect } from 'react';
import { TextField, Button, Typography, Container, Box, Checkbox, FormControlLabel, Grid, Paper, Divider } from '@mui/material';
import { useNavigate } from 'react-router-dom';

interface Profile {
  user_id: number;
  is_freelancer: boolean;
  skills: string[];
  bio: string;
  hourly_rate: number;
  portfolio_url?: string;
  work_history?: string;
  certifications?: string[];
  phone_number?: string;
  linkedin_url?: string;
  github_url?: string;
  personal_website_url?: string;
  degree?: string;
  university?: string;
  graduation_year?: number;
  languages?: string[];
  availability?: string;
  city?: string;
  country?: string;
}

const ProfileForm: React.FC = () => {
  const [isFreelancer, setIsFreelancer] = useState(false);
  const [skills, setSkills] = useState('');
  const [bio, setBio] = useState('');
  const [hourlyRate, setHourlyRate] = useState<number | string>('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [workHistory, setWorkHistory] = useState('');
  const [certifications, setCertifications] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [linkedinUrl, setLinkedinUrl] = useState('');
  const [githubUrl, setGithubUrl] = useState('');
  const [personalWebsiteUrl, setPersonalWebsiteUrl] = useState('');
  const [degree, setDegree] = useState('');
  const [university, setUniversity] = useState('');
  const [graduationYear, setGraduationYear] = useState<number | string>('');
  const [languages, setLanguages] = useState('');
  const [availability, setAvailability] = useState('');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const token = localStorage.getItem('token');
        const userId = JSON.parse(atob(token!.split('.')[1])).id; // Decode JWT to get user ID
        const response = await fetch(`http://localhost:3001/api/profiles/${userId}`, {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        if (response.ok) {
          const data: Profile = await response.json();
          setIsFreelancer(data.is_freelancer);
          setSkills(data.skills ? data.skills.join(', ') : '');
          setBio(data.bio || '');
          setHourlyRate(data.hourly_rate || '');
          setPortfolioUrl(data.portfolio_url || '');
          setWorkHistory(data.work_history || '');
          setCertifications(data.certifications ? data.certifications.join(', ') : '');
          setPhoneNumber(data.phone_number || '');
          setLinkedinUrl(data.linkedin_url || '');
          setGithubUrl(data.github_url || '');
          setPersonalWebsiteUrl(data.personal_website_url || '');
          setDegree(data.degree || '');
          setUniversity(data.university || '');
          setGraduationYear(data.graduation_year || '');
          setLanguages(data.languages ? data.languages.join(', ') : '');
          setAvailability(data.availability || '');
          setCity(data.city || '');
          setCountry(data.country || '');
        } else if (response.status === 404) {
          // Profile not found, user can create one
          console.log('Profile not found, creating new one.');
        } else {
          console.error('Failed to fetch profile');
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      const userId = JSON.parse(atob(token!.split('.')[1])).id; // Decode JWT to get user ID

      const method = 'PUT'; // Assume update for now, will handle create if 404
      let url = `http://localhost:3001/api/profiles/${userId}`;

      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          is_freelancer: isFreelancer,
          skills: skills.split(',').map(s => s.trim()),
          bio,
          hourly_rate: Number(hourlyRate),
          portfolio_url: portfolioUrl,
          work_history: workHistory,
          certifications: certifications.split(',').map(s => s.trim()),
          phone_number: phoneNumber,
          linkedin_url: linkedinUrl,
          github_url: githubUrl,
          personal_website_url: personalWebsiteUrl,
          degree: degree,
          university: university,
          graduation_year: Number(graduationYear),
          languages: languages.split(',').map(s => s.trim()),
          availability: availability,
          city: city,
          country: country,
        }),
      });

      if (response.ok) {
        alert('Profile updated successfully!');
        navigate('/'); // Redirect to dashboard or profile view
      } else if (response.status === 404 && method === 'PUT') {
        // If profile not found on PUT, try POST to create
        const createResponse = await fetch('http://localhost:3001/api/profiles', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`,
          },
          body: JSON.stringify({
            is_freelancer: isFreelancer,
            skills: skills.split(',').map(s => s.trim()),
            bio,
            hourly_rate: Number(hourlyRate),
            portfolio_url: portfolioUrl,
            work_history: workHistory,
            certifications: certifications.split(',').map(s => s.trim()),
            phone_number: phoneNumber,
            linkedin_url: linkedinUrl,
            github_url: githubUrl,
            personal_website_url: personalWebsiteUrl,
            degree: degree,
            university: university,
            graduation_year: Number(graduationYear),
            languages: languages.split(',').map(s => s.trim()),
            availability: availability,
            city: city,
            country: country,
          }),
        });

        if (createResponse.ok) {
          alert('Profile created successfully!');
          navigate('/');
        } else {
          const errorData = await createResponse.json();
          console.error('Failed to create profile:', errorData);
          alert(errorData.message || 'Failed to create profile');
        }
      } else {
        const errorData = await response.json();
        console.error('Failed to update profile:', errorData);
        alert(errorData.message || 'Failed to update profile');
      }
    } catch (error) {
      console.error('Error saving profile:', error);
      alert('An error occurred while saving the profile.');
    }
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography component="h1" variant="h5" gutterBottom>
          Manage Profile
        </Typography>
        <Paper elevation={3} sx={{ p: 4, width: '100%', maxWidth: '800px' }}>
          <Box component="form" onSubmit={handleSubmit} noValidate sx={{ mt: 1 }}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={isFreelancer}
                  onChange={(e) => setIsFreelancer(e.target.checked)}
                  name="isFreelancer"
                  color="primary"
                />
              }
              label="I am a Freelancer"
            />

            {isFreelancer && (
              <>
                <Typography variant="h6" sx={{ mt: 3, mb: 2 }}>Basic Information</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="skills"
                      label="Skills (comma-separated)"
                      name="skills"
                      value={skills}
                      onChange={(e) => setSkills(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="hourlyRate"
                      label="Hourly Rate"
                      name="hourlyRate"
                      type="number"
                      value={hourlyRate}
                      onChange={(e) => setHourlyRate(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="bio"
                      label="Bio"
                      name="bio"
                      multiline
                      rows={4}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                    />
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" sx={{ mb: 2 }}>Contact & Social Media</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="phoneNumber"
                      label="Phone Number"
                      name="phoneNumber"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="linkedinUrl"
                      label="LinkedIn Profile URL"
                      name="linkedinUrl"
                      value={linkedinUrl}
                      onChange={(e) => setLinkedinUrl(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="githubUrl"
                      label="GitHub Profile URL"
                      name="githubUrl"
                      value={githubUrl}
                      onChange={(e) => setGithubUrl(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="personalWebsiteUrl"
                      label="Personal Website URL"
                      name="personalWebsiteUrl"
                      value={personalWebsiteUrl}
                      onChange={(e) => setPersonalWebsiteUrl(e.target.value)}
                    />
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" sx={{ mb: 2 }}>Education</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="degree"
                      label="Degree"
                      name="degree"
                      value={degree}
                      onChange={(e) => setDegree(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="university"
                      label="University"
                      name="university"
                      value={university}
                      onChange={(e) => setUniversity(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="graduationYear"
                      label="Graduation Year"
                      name="graduationYear"
                      type="number"
                      value={graduationYear}
                      onChange={(e) => setGraduationYear(e.target.value)}
                    />
                  </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                <Typography variant="h6" sx={{ mb: 2 }}>Other Details</Typography>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="languages"
                      label="Languages (comma-separated)"
                      name="languages"
                      value={languages}
                      onChange={(e) => setLanguages(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="availability"
                      label="Availability (e.g., full-time, part-time)"
                      name="availability"
                      value={availability}
                      onChange={(e) => setAvailability(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="city"
                      label="City"
                      name="city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="country"
                      label="Country"
                      name="country"
                      value={country}
                      onChange={(e) => setCountry(e.target.value)}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      margin="normal"
                      fullWidth
                      id="certifications"
                      label="Certifications (comma-separated)"
                      name="certifications"
                      value={certifications}
                      onChange={(e) => setCertifications(e.target.value)}
                    />
                  </Grid>
                </Grid>
              </>
            )}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
            >
              Save Profile
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default ProfileForm;
