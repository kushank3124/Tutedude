# 🔧 Troubleshooting Guide - Tutedude Proctoring System

## 🚨 Common Issues and Solutions

### 1. Camera Not Working

#### Issue: "Failed to access camera"
**Solutions:**
- Check browser permissions (Chrome: Settings > Privacy > Camera)
- Ensure HTTPS in production (camera requires secure context)
- Try different browser (Chrome recommended)
- Check if camera is being used by another application

#### Issue: "Video stream error"
**Solutions:**
- Refresh the page and allow camera permissions again
- Check camera hardware connections
- Try different camera if available
- Restart browser

### 2. Detection Features Not Working

#### Issue: "MediaPipe FaceMesh not available"
**Solutions:**
- Check internet connection (MediaPipe loads from CDN)
- Try refreshing the page
- Check browser console for loading errors
- Use Chrome browser for best compatibility

#### Issue: "COCO-SSD model failed to load"
**Solutions:**
- Ensure stable internet connection
- Check browser console for TensorFlow.js errors
- Try refreshing the page
- Model loading can take 30-60 seconds

#### Issue: "No detection events"
**Solutions:**
- Check browser console for errors
- Ensure video is playing (not paused)
- Try the test page at `/test` to verify detection
- Check if detection settings are enabled

### 3. Real-time Events Not Updating

#### Issue: "Events not appearing in UI"
**Solutions:**
- Check WebSocket connection in browser console
- Verify server is running and accessible
- Check network connectivity
- Try refreshing the page

#### Issue: "Statistics not updating"
**Solutions:**
- Check if detection engine is running
- Verify event handling in browser console
- Ensure session is active
- Check for JavaScript errors

### 4. Report Generation Issues

#### Issue: "Failed to generate report"
**Solutions:**
- Check MongoDB connection
- Verify session exists in database
- Check server logs for errors
- Ensure report directory exists

#### Issue: "PDF download not working"
**Solutions:**
- Check browser popup blockers
- Verify file permissions
- Try different browser
- Check server storage space

### 5. Performance Issues

#### Issue: "Detection is slow"
**Solutions:**
- Close other browser tabs
- Reduce video resolution
- Use Chrome browser
- Check system resources

#### Issue: "High CPU usage"
**Solutions:**
- Lower video frame rate
- Disable unnecessary detection features
- Use hardware acceleration
- Close other applications

## 🧪 Testing Detection Features

### Test Page Access
Navigate to `http://localhost:3000/test` to access the detection test page.

### Manual Testing Steps

#### 1. Camera Test
```javascript
// Check camera access
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => console.log('Camera working'))
  .catch(err => console.error('Camera error:', err));
```

#### 2. Detection Engine Test
```javascript
// Check detection engine
const engine = new DetectionEngine();
engine.initialize().then(() => console.log('Engine ready'));
```

#### 3. Event Simulation
Use the "Simulate Events" button on the test page to verify event handling.

## 🔍 Debugging Steps

### 1. Browser Console Debugging
Open browser console (F12) and check for:
- JavaScript errors
- Network request failures
- WebSocket connection issues
- Detection engine initialization

### 2. Server Logs Debugging
Check server console for:
- MongoDB connection errors
- WebSocket connection issues
- API endpoint errors
- File permission problems

### 3. Network Debugging
- Check if all CDN resources are loading
- Verify WebSocket connection
- Test API endpoints manually
- Check firewall settings

## 🛠️ Manual Fixes

### Fix 1: Reset Detection Engine
```javascript
// In browser console
if (window.proctoringApp && window.proctoringApp.detectionEngine) {
    window.proctoringApp.detectionEngine.stop();
    window.proctoringApp.detectionEngine = null;
    // Restart detection
    window.proctoringApp.initializeDetection();
}
```

### Fix 2: Clear Browser Cache
- Clear browser cache and cookies
- Hard refresh (Ctrl+F5)
- Try incognito/private mode

### Fix 3: Restart Server
```bash
# Stop server (Ctrl+C)
# Restart
npm start
```

### Fix 4: Reset Database
```bash
# Clear MongoDB data
mongo
use proctoring
db.dropDatabase()
```

## 📊 Performance Optimization

### Browser Optimization
- Use Chrome for best performance
- Enable hardware acceleration
- Close unnecessary tabs
- Disable browser extensions

### Server Optimization
- Increase Node.js memory limit
- Use PM2 for process management
- Optimize MongoDB queries
- Use Redis for session caching

### Detection Optimization
- Lower video resolution
- Reduce detection frequency
- Use efficient detection models
- Implement detection throttling

## 🚨 Emergency Procedures

### Complete System Reset
1. Stop server (Ctrl+C)
2. Clear browser cache
3. Restart MongoDB
4. Run `npm install` again
5. Start server with `npm start`

### Fallback Mode
If detection fails completely:
1. Use demo mode for testing
2. Simulate events manually
3. Focus on report generation
4. Document issues for support

## 📞 Getting Help

### Check These First
1. Browser console errors
2. Server console logs
3. Network connectivity
4. Camera permissions

### Provide This Information
- Browser and version
- Operating system
- Error messages from console
- Steps to reproduce issue

### Common Error Messages

#### "getUserMedia is not defined"
- Use HTTPS in production
- Check browser compatibility
- Update browser version

#### "FaceMesh is not defined"
- Check internet connection
- Try refreshing page
- Use Chrome browser

#### "WebSocket connection failed"
- Check server is running
- Verify port 3000 is accessible
- Check firewall settings

#### "MongoDB connection failed"
- Start MongoDB service
- Check connection string
- Verify database permissions

## ✅ Verification Checklist

### Before Reporting Issues
- [ ] Browser console shows no errors
- [ ] Camera permissions granted
- [ ] Server is running on port 3000
- [ ] MongoDB is accessible
- [ ] Internet connection is stable
- [ ] Using Chrome browser
- [ ] Test page works at `/test`

### Detection Features Checklist
- [ ] Camera video displays
- [ ] Detection engine initializes
- [ ] Events appear in console
- [ ] Statistics update
- [ ] Real-time alerts work
- [ ] Report generation works

## 🎯 Quick Fixes

### Issue: Nothing works
**Fix:** Restart everything
```bash
# Stop server, clear cache, restart
npm start
```

### Issue: Detection not accurate
**Fix:** Improve lighting and positioning
- Ensure good lighting
- Position camera at eye level
- Remove background distractions

### Issue: Events not saving
**Fix:** Check database connection
- Verify MongoDB is running
- Check connection string
- Test database connectivity

### Issue: Reports not generating
**Fix:** Check file permissions
- Ensure reports directory exists
- Check write permissions
- Verify PDF generation libraries

## 🔧 Advanced Debugging

### Enable Debug Logging
```javascript
// In browser console
localStorage.setItem('debug', 'true');
// Refresh page for debug output
```

### Check Detection Engine Status
```javascript
// In browser console
console.log('Detection Engine:', window.proctoringApp.detectionEngine);
console.log('Is Running:', window.proctoringApp.detectionEngine?.isRunning);
```

### Monitor WebSocket Connection
```javascript
// In browser console
console.log('Socket Connected:', window.proctoringApp.socket?.connected);
```

## 📈 Performance Monitoring

### Browser Performance
- Monitor CPU usage in Task Manager
- Check memory usage in DevTools
- Watch for memory leaks
- Monitor network requests

### Server Performance
- Monitor server CPU and memory
- Check MongoDB performance
- Watch for connection limits
- Monitor disk space

---

## 🎯 Summary

Most issues can be resolved by:
1. **Checking browser console** for errors
2. **Ensuring camera permissions** are granted
3. **Using Chrome browser** for best compatibility
4. **Restarting the server** if needed
5. **Testing with the test page** at `/test`

If issues persist, check the server logs and provide detailed error information for further assistance.
