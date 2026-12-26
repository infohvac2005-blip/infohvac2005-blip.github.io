;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZAREA | Civil | Area of a closed polyline, inserted as text
(vl-load-com)
(defun c:HZAREA (/ e obj area pt)
  (setq e (car (entsel "\nSelect closed polyline: ")))
  (if e
    (progn
      (setq obj (vlax-ename->vla-object e))
      (if (vlax-property-available-p obj 'Area)
        (progn
          (setq area (vla-get-Area obj))
          (setq pt (getpoint "\nText insertion point: "))
          (if pt (command "_.TEXT" pt "" "" (strcat "AREA = " (rtos area 2 2))))
          (princ (strcat "\nArea = " (rtos area 2 3))))
        (princ "\nSelected object has no Area property."))))
  (princ))
