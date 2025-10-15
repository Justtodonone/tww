export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Credentials', true);
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader('Access-Control-Allow-Headers', 'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  if (req.method === 'POST') {
    try {
      const { scriptName, player, message, level = 'info' } = req.body;
      
      // Validate required fields
      if (!scriptName || !message) {
        return res.status(400).json({ error: 'scriptName and message are required' });
      }

      // Here you would typically save to a database
      // For this example, we'll just log and return success
      console.log('Received log:', {
        scriptName,
        player,
        message,
        level,
        timestamp: new Date().toISOString()
      });

      res.status(200).json({ 
        success: true, 
        message: 'Log received successfully' 
      });
    } catch (error) {
      console.error('Error processing log:', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  } else if (req.method === 'GET') {
    // Return sample logs for display (in a real app, fetch from database)
    const sampleLogs = [
      {
        id: 1,
        scriptName: 'AutoFarm',
        player: 'Player123',
        message: 'Script started successfully',
        level: 'info',
        timestamp: new Date().toISOString()
      },
      {
        id: 2,
        scriptName: 'AutoFarm',
        player: 'Player456',
        message: 'Encountered obstacle at position (10, 5, 2)',
        level: 'warning',
        timestamp: new Date().toISOString()
      }
    ];
    
    res.status(200).json(sampleLogs);
  } else {
    res.status(405).json({ error: 'Method not allowed' });
  }
}
