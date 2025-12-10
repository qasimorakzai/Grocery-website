import onlineAppImg from "../assets/images/banner-onlineapp.png";
import appStoreBadge from "../assets/images/img-app-store.png";
import googlePlayBadge from "../assets/images/img-google-play.png";

const DownloadAppSection = () => {
    return (
      <div className="w-full px-8 py-2">
        <div className="max-w-5xl mx-auto bg-linear-to-r from-yellow-400 to-yellow-300 rounded-3xl overflow-hidden -mt-44">
          <div className="flex items-center justify-between p-10">
            {/* Left Content */}
            <div className="flex-1 ml-16">
              <h2 className="text-5xl font-bold text-gray-900 mb-4">
                Download Organic<br />App
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                Online Orders made easy, fast and reliable
              </p>
              
              {/* App Store Buttons */}
              <div className="flex flex-col gap-4 w-64">
                {/* App Store Button */}
                <div className="bg-black rounded-lg overflow-hidden w-48 h-15">
                  <img 
                    src={appStoreBadge}
                    alt="Download on App Store"
                    className=""
                  />
                </div>
                
                {/* Google Play Button */}
                <div className="w-54 h-17 -mt-2">
                  <img 
                    src={googlePlayBadge}
                   
                   
                  />
                </div>
              </div>
            </div>
            
            {/* Right Image */}
            <div className="flex-1 flex justify-end items-center mr-16">
              <img 
                src={onlineAppImg}
                alt="App Preview"
                className="w-full max-w-2xl h-auto object-contain"
              />
            </div>
          </div>
        </div>
      </div>
    );
  };
  
  export default DownloadAppSection;