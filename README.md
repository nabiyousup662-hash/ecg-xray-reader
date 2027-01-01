# ইসিজি, এক্স-রে ও রক্ত রিপোর্ট রিডার

কাগজের ১২ লিড ECG ও বুকের X-ray ও ছাপানো রক্তের রিপোর্টের ছবি থেকে সম্ভাব্য ফল দেখায়। বিশ্লেষণ হয় ব্যবহারকারীর নিজের ব্রাউজারে, ছবি কোথাও পাঠানো হয় না।

**এটি চিকিৎসকের সহায়ক, বিকল্প নয়। অনুমোদিত চিকিৎসা যন্ত্র নয়।**

## Files
- `index.html`, `app.js`: page and results
- `digit.js`: photo of a paper ECG to a 12-lead signal
- `ecg.onnx`: ECG model, trained for this app on PTB-XL
- `cxr.onnx`: TorchXRayVision DenseNet121 (all datasets), stored as float16
- `ocr.js`, `ocr-det.onnx`, `ocr-rec.onnx`, `ocr-dict.json`: reads printed text (PP-OCRv5 mobile)
- `blood.js`: printed values to one unit system, then rule-based differential (own wording; ranges and rules checked against Davidson's 25th ed., 2026; not affiliated with the publisher)
- `kb.js`, `clinic.js`: 414 symptoms and 976 diseases (own wording, estimated weights, not validated on patients), symptom search in Bangla/English/Banglish, symptom + blood ranking, follow-up questions
- `config.json`: thresholds and measured accuracy

Static site, no build step. Run locally with `python3 -m http.server`.

## Credits
- [PTB-XL](https://physionet.org/content/ptb-xl/) (CC BY 4.0), Wagner et al.
- [TorchXRayVision](https://github.com/mlmed/torchxrayvision), Cohen et al.
- [PaddleOCR](https://github.com/PaddlePaddle/PaddleOCR) (Apache 2.0)
- [ONNX Runtime Web](https://github.com/microsoft/onnxruntime) (MIT)
- Sample X-ray: [COVID-19 Image Repository](https://github.com/ml-workgroup/covid-19-image-repository), Hannover (CC BY 3.0)

## Patient visit

The first tab follows a real consultation. The doctor enters the complaint, how long it has lasted and vital signs; `clinic.js` ranks at most three diseases and `invest.js` turns them into a short investigation list (`kbi.js`, at most six pre-ticked laboratory or imaging tests). On the return visit, blood values from photos and ticked findings (X-ray, ultrasound, ECG and so on) are combined with the same symptoms. Patients are kept by serial number in the browser's local storage only. Weights are estimates and have not been validated on real patients.
