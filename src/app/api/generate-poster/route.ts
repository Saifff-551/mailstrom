import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    
    let caption = "Education Minister Dharmendra Pradhan must take responsibility for paper leaks and severe mismanagement in competitive exams like NEET-UG. Step down to ensure a transparent investigation! ⚡\n\nTake action now: http://localhost:3000\n\n#EducationReform #ProjectMailStorm #NEETLeaks #DharmendraPradhanResign";
    let imageData = "";
    
    if (apiKey) {
      try {
        // Step 1: Query Gemini using Search Grounding to summarize paper leak concerns
        const searchPrompt = "Summarize the recent paper leak concerns and student protests regarding Education Minister Dharmendra Pradhan and competitive exams in India in 2 sentences.";
        const searchRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: searchPrompt }] }],
            tools: [{ google_search: {} }]
          })
        });
        
        let searchSummary = "mismanagement and paper leaks in competitive examinations like NEET-UG";
        if (searchRes.ok) {
          const searchData = await searchRes.json();
          const textResponse = searchData.candidates?.[0]?.content?.parts?.[0]?.text;
          if (textResponse) {
            searchSummary = textResponse.trim().replace(/\n/g, " ");
          }
        }
        
        // Update caption with search context
        caption = `Education Minister Dharmendra Pradhan must take responsibility for: ${searchSummary}\n\nJoin the campaign, send your pre-filled email, and sign the petition. Your voice matters. ⚡\n\n#EducationReform #ProjectMailStorm #NEETLeaks #DharmendraPradhanResign`;
        
        // Step 2: Query Imagen 3 for Image Generation
        const imagenPrompt = `A powerful, premium digital campaign poster demanding the resignation of Union Education Minister Dharmendra Pradhan. Background is dark cyber neon with electric blue and purple highlights. Text clearly visible: 'DEMAND FOR RESIGNATION' and 'ACCOUNTABILITY IN EDUCATION'. Cyberpunk style high-resolution artwork. Context: ${searchSummary}`;
        const imagenRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:generateImages?key=${apiKey}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            prompt: imagenPrompt,
            aspectRatio: '1:1',
            numberOfImages: 1
          })
        });
        
        if (imagenRes.ok) {
          const imagenData = await imagenRes.json();
          const base64Bytes = imagenData.generatedImages?.[0]?.image?.imageBytes;
          if (base64Bytes) {
            imageData = `data:image/jpeg;base64,${base64Bytes}`;
          }
        }
      } catch (apiErr) {
        console.error('Error calling Gemini APIs:', apiErr);
      }
    }
    
    // Fallback if no API key or API call failed
    if (!imageData) {
      // Dynamic SVG Fallback
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="600" height="800" viewBox="0 0 600 800">
  <rect width="600" height="800" fill="#0B0B0F"/>
  <path d="M 0,200 L 600,200 M 0,400 L 600,400 M 0,600 L 600,600" stroke="#bd00ff" stroke-opacity="0.1" stroke-width="2"/>
  <path d="M 150,0 L 150,800 M 300,0 L 300,800 M 450,0 L 450,800" stroke="#00d2ff" stroke-opacity="0.1" stroke-width="2"/>
  <circle cx="300" cy="400" r="250" fill="url(#purpleGlow)" opacity="0.15" filter="blur(60px)"/>
  <circle cx="300" cy="200" r="150" fill="url(#blueGlow)" opacity="0.15" filter="blur(60px)"/>
  <defs>
    <radialGradient id="purpleGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#bd00ff"/>
      <stop offset="100%" stop-color="transparent"/>
    </radialGradient>
    <radialGradient id="blueGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#00d2ff"/>
      <stop offset="100%" stop-color="transparent"/>
    </radialGradient>
    <linearGradient id="neonText" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#00d2ff"/>
      <stop offset="100%" stop-color="#bd00ff"/>
    </linearGradient>
  </defs>
  <rect x="50" y="50" width="500" height="700" rx="15" fill="rgba(15, 15, 23, 0.65)" stroke="url(#neonText)" stroke-width="2"/>
  <text x="300" y="140" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="800" font-size="28" fill="#ffffff" letter-spacing="4">PROJECT MAILSTORM</text>
  <text x="300" y="170" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="#00d2ff" letter-spacing="2" opacity="0.8">CIVIC ADVOCACY CAMPAIGN</text>
  <g transform="translate(250, 240)" stroke="url(#neonText)" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round">
    <path d="M4 4h92v60H4z"/>
    <path d="M4 4l46 32 46-32M4 64l30-22M96 64L66 42"/>
    <circle cx="50" cy="30" r="22" stroke="#ff3b30" stroke-width="4"/>
    <line x1="34" y1="14" x2="66" y2="46" stroke="#ff3b30" stroke-width="4"/>
  </g>
  <text x="300" y="440" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="42" fill="#ff3b30">DEMAND FOR</text>
  <text x="300" y="495" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="900" font-size="46" fill="url(#neonText)">RESIGNATION</text>
  <text x="300" y="560" text-anchor="middle" font-family="system-ui, sans-serif" font-weight="600" font-size="14" fill="#a0a0b0">ACCOUNTABILITY IN EDUCATION SYSTEM</text>
  <line x1="150" y1="600" x2="450" y2="600" stroke="rgba(255,255,255,0.1)" stroke-width="1"/>
  <text x="300" y="650" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" fill="#808090" font-style="italic">"The integrity of competitive exams must be upheld."</text>
  <text x="300" y="700" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" fill="#ffffff" letter-spacing="3" opacity="0.6">TAKE ACTION: MAILSTORM.CIVIC</text>
</svg>`;
      
      const base64Svg = Buffer.from(svg).toString('base64');
      imageData = `data:image/svg+xml;base64,${base64Svg}`;
    }
    
    return NextResponse.json({ image: imageData, caption });
  } catch (error) {
    console.error('Error in POST /api/generate-poster:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
