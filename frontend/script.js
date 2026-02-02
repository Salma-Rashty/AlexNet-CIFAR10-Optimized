(function(){
  const uploadArea = document.getElementById('uploadArea');
  const fileInput = document.getElementById('imageInput');
  const browseBtn = document.getElementById('browseBtn');
  const preview = document.getElementById('preview');
  const predictBtn = document.getElementById('predictBtn');
  const resultCard = document.getElementById('resultCard');
  const predictionLabel = document.getElementById('predictionLabel');
  const confidenceLabel = document.getElementById('confidenceLabel');
  const confidenceFill = document.getElementById('confidenceFill');

  let currentFile = null;

  function showPreview(file){
    const reader = new FileReader();
    reader.onload = e=>{
      preview.src = e.target.result;
      preview.classList.remove('hidden');
    };
    reader.readAsDataURL(file);
  }

  browseBtn.addEventListener('click', ()=> fileInput.click());

  uploadArea.addEventListener('click', ()=> fileInput.click());

  uploadArea.addEventListener('dragover', e=>{ e.preventDefault(); uploadArea.classList.add('dragover'); });
  uploadArea.addEventListener('dragleave', e=>{ e.preventDefault(); uploadArea.classList.remove('dragover'); });
  uploadArea.addEventListener('drop', e=>{
    e.preventDefault(); uploadArea.classList.remove('dragover');
    const f = e.dataTransfer.files && e.dataTransfer.files[0];
    if(f && f.type.startsWith('image/')){
      currentFile = f; fileInput.files = e.dataTransfer.files; showPreview(f); predictBtn.disabled = false;
    }
  });

  fileInput.addEventListener('change', (e)=>{
    const f = e.target.files && e.target.files[0];
    if(!f) return;
    if(!f.type.startsWith('image/')){ alert('Please select an image file'); return; }
    currentFile = f; showPreview(f); predictBtn.disabled = false;
  });

  function setLoading(isLoading){
    predictBtn.disabled = isLoading || !currentFile;
    predictBtn.textContent = isLoading ? 'Predicting…' : 'Predict';
  }

  predictBtn.addEventListener('click', async ()=>{
    if(!currentFile) return alert('Select an image first');
    setLoading(true);
    resultCard.classList.add('hidden');
    predictionLabel.textContent = '—';
    confidenceLabel.textContent = '—';
    confidenceFill.style.width = '0%';

    const form = new FormData();
    form.append('image', currentFile);

    const endpoint = (window.location.origin || 'http://127.0.0.1:5000') + '/predict';

    try{
      const res = await fetch(endpoint, { method:'POST', body: form });
      if(!res.ok) throw new Error('Server error');
      const data = await res.json();
      predictionLabel.textContent = data.prediction || '—';
      confidenceLabel.textContent = (data.confidence != null) ? data.confidence + '%' : '—';
      const w = Math.max(0, Math.min(100, Number(data.confidence) || 0));
      confidenceFill.style.width = w + '%';
      resultCard.classList.remove('hidden');
    }catch(err){
      alert('Prediction failed: '+ (err.message || err));
    }finally{
      setLoading(false);
    }
  });
})();
