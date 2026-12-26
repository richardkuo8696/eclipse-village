# par.sh ids cam w h out page：分兩批平行算圖
IFS=, read -ra A <<<"$1"; n=$(( (${#A[@]}+2)/3 )); for ((i=0;i<${#A[@]};i+=n)); do PG=$6 node shoota.mjs $(IFS=,; echo "${A[*]:i:n}") $2 $3 $4 $5 2>&1 | grep -v "Driver\| 0 [0-9.]*s\|parameter 'map'" | cut -c1-500 & done; wait
