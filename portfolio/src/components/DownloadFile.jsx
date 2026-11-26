import './LinkButton.css'
import downloadLogo from '../assets/ab-download-manager.svg'

export default function DownloadFile({
  filePath = '/A4 - 1 (1)_A4 - 2_merged.pdf',
  fileName = 'file.pdf',
  label = 'Download File',
  className = '',
}) {
 const handleDownload = () => {
   fetch(filePath, {
     method: 'GET',
     headers: {
       'Content-Type': 'application/pdf',
     },
   })
     .then((response) => response.blob())
     .then((blob) => {
       const url = window.URL.createObjectURL(blob);
       const link = document.createElement('a');
       link.href = url;
       link.setAttribute('download', fileName);
       document.body.appendChild(link);
       link.click();
       link.parentNode.removeChild(link);
       window.URL.revokeObjectURL(url);
     })
     .catch((error) => console.error('Error downloading file:', error));
 };
 return (
   <button type='button' className={`download-button ${className}`.trim()} onClick={handleDownload}>
        {label} <img className='logo' src={downloadLogo} alt=''></img>
    </button>
 );
};
