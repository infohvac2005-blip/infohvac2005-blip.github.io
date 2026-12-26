;;; Horizon Engineering — original AutoLISP routine. Free to use. Test on a copy of your drawing first.
;;; هورايزون — روتين أصلي مجاني. جرّب على نسخة من الرسم أولًا.
;;; Command: HZGRID | Civil | Draw a grid of lines with user spacing/count
(vl-load-com)
(defun c:HZGRID (/ org dx dy nx ny i x y)
  (setq org (getpoint "\nGrid origin: "))
  (setq dx (getdist "\nX spacing: ") dy (getdist "\nY spacing: "))
  (setq nx (getint "\nNumber of vertical lines: ") ny (getint "\nNumber of horizontal lines: "))
  (if (and org dx dy nx ny)
    (progn
      (setq i 0)
      (while (< i nx)
        (setq x (+ (car org) (* i dx)))
        (command "_.LINE" (list x (cadr org)) (list x (+ (cadr org) (* (1- ny) dy))) "")
        (setq i (1+ i)))
      (setq i 0)
      (while (< i ny)
        (setq y (+ (cadr org) (* i dy)))
        (command "_.LINE" (list (car org) y) (list (+ (car org) (* (1- nx) dx)) y) "")
        (setq i (1+ i)))))
  (princ))
