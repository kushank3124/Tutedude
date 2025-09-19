# 🎥 Tutedude Proctoring System - Demo Guide

## 🚀 Quick Start Demo

### 1. Setup and Installation
```bash
# Clone the repository
git clone <repository-url>
cd tutedude-proctoring-system

# Install dependencies
npm install

# Start MongoDB (if not running)
# Windows: Start MongoDB service
# Linux/Mac: mongod

# Start the application
npm start
```

### 2. Access the Application
- Open your browser and navigate to `http://localhost:3000`
- Allow camera and microphone permissions when prompted

### 3. Start a Demo Session
1. **Fill in Session Details:**
   - Candidate Name: "John Doe"
   - Interviewer Name: "Jane Smith"

2. **Click "Start Session"**
   - The system will request camera access
   - Video feed will appear with detection overlay

### 4. Test Detection Features

#### Focus Detection Test:
- Look directly at the camera (should show "🔍 Focused")
- Look away from the camera for 5+ seconds
- System will detect focus loss and show warning

#### Object Detection Test:
- Hold a phone or book in front of the camera
- System will detect and flag suspicious objects
- Remove the object to see detection clear

#### Multiple Faces Test:
- Have another person appear in the camera view
- System will detect multiple faces and alert

#### Absence Detection Test:
- Cover the camera or move completely out of frame
- System will detect absence after 10 seconds

### 5. Monitor Real-time Events
- Watch the "Real-time Events" panel for live updates
- Check the "Detection Statistics" for counts
- Observe status indicators on the video feed

### 6. Generate Report
1. Click "End Session" when done testing
2. View the generated proctoring report
3. Download PDF or CSV format reports

## 🎯 Demo Scenarios

### Scenario 1: Perfect Interview
- Maintain eye contact with camera
- No unauthorized objects in frame
- Single person visible
- Expected Score: 90-100

### Scenario 2: Minor Distractions
- Look away occasionally (2-3 times)
- Brief phone usage
- Expected Score: 70-85

### Scenario 3: Major Violations
- Extended focus loss (10+ seconds)
- Multiple unauthorized objects
- Multiple people in frame
- Expected Score: 40-60

## 📊 Understanding the Report

### Integrity Score Calculation:
- **100 points** starting score
- **-2 points** per focus loss event
- **-5 points** per object detection
- **-10 points** per multiple faces
- **-15 points** per absence event

### Score Interpretation:
- **90-100**: Excellent - No significant issues
- **80-89**: Good - Minor issues detected
- **60-79**: Fair - Some concerns detected
- **0-59**: Poor - Multiple violations detected

## 🔧 Technical Features Demonstrated

### Real-time Detection:
- Face mesh tracking with MediaPipe
- Object detection with TensorFlow.js COCO-SSD
- Eye tracking for focus detection
- Multiple face detection

### Event Logging:
- Timestamped events with metadata
- Real-time WebSocket communication
- Database persistence with MongoDB
- Event severity classification

### Report Generation:
- PDF reports with detailed analysis
- CSV export for data analysis
- Integrity scoring algorithm
- Event timeline with metadata

## 🎁 Bonus Features Demo

### Eye Closure Detection:
- Blink rapidly or close eyes for extended periods
- System detects drowsiness patterns
- Alerts for potential cheating

### Audio Detection:
- Enable audio detection in settings
- Speak in background or have others talk
- System monitors for unauthorized voices

### Real-time Alerts:
- Live notifications for interviewer
- Visual indicators on video feed
- Sound alerts (if enabled)

## 🐛 Troubleshooting Demo Issues

### Camera Not Working:
- Check browser permissions
- Try different browser (Chrome recommended)
- Ensure good lighting

### Detection Not Accurate:
- Improve lighting conditions
- Position camera at eye level
- Remove background distractions

### Performance Issues:
- Close other applications
- Use Chrome for best performance
- Ensure stable internet connection

## 📱 Browser Compatibility

### Recommended:
- Chrome 80+ (Best performance)
- Firefox 75+ (Good support)
- Safari 13+ (Limited features)

### Not Supported:
- Internet Explorer
- Older mobile browsers

## 🎬 Demo Video Script

### 1. Introduction (30 seconds)
- Show the application interface
- Explain the purpose and features
- Demonstrate camera access

### 2. Focus Detection (45 seconds)
- Show normal focused state
- Demonstrate looking away
- Show real-time alerts

### 3. Object Detection (45 seconds)
- Show phone detection
- Demonstrate book detection
- Show multiple object detection

### 4. Report Generation (30 seconds)
- End the session
- Show the generated report
- Download PDF/CSV

### 5. Conclusion (30 seconds)
- Summarize key features
- Show integrity scoring
- Highlight bonus features

## 📋 Demo Checklist

- [ ] Application starts successfully
- [ ] Camera access granted
- [ ] Focus detection working
- [ ] Object detection working
- [ ] Multiple face detection working
- [ ] Real-time events updating
- [ ] Statistics updating
- [ ] Report generation working
- [ ] PDF download working
- [ ] CSV download working

## 🎯 Key Points to Highlight

1. **Real-time Detection**: Immediate feedback on violations
2. **Comprehensive Monitoring**: Multiple detection types
3. **Detailed Reporting**: Complete audit trail
4. **Easy to Use**: Simple interface for interviewers
5. **Scalable**: Can handle multiple sessions
6. **Secure**: Local processing, no cloud dependency

## 📞 Support During Demo

If issues arise during the demo:
1. Check browser console for errors
2. Verify MongoDB is running
3. Ensure stable internet connection
4. Try refreshing the page
5. Check camera permissions

## 🏆 Demo Success Criteria

- All detection features working
- Real-time events updating
- Report generation successful
- No major technical issues
- Smooth user experience
- Clear demonstration of value
